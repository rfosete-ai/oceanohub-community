//! Separate local sockets. Caddy may proxy the site listener only.
use crate::{
    Problem,
    metrics::Metrics,
    panel,
    releases::{Id, Store, Upload},
    wordpress::Bridge,
};
use anyhow::{Context, Result};
use bytes::Bytes;
use http_body_util::{BodyExt, Full, Limited};
use hyper::{
    Method, Request, Response,
    body::Incoming,
    header::{self, HeaderName, HeaderValue},
    server::conn::http1,
    service::service_fn,
};
use hyper_util::rt::{TokioIo, TokioTimer};
use percent_encoding::percent_decode_str;
use serde::{
    Deserialize, Deserializer,
    de::{SeqAccess, Visitor},
};
use std::{
    convert::Infallible,
    io::Write,
    net::Ipv4Addr,
    sync::{Arc, Mutex},
    time::Duration,
};
use tokio::{net::TcpListener, sync::Semaphore, task::spawn_blocking, time::timeout};

const HTML: &str = "text/html; charset=utf-8";
const TEXT: &str = "text/plain; charset=utf-8";
const JS: &str = "text/javascript; charset=utf-8";
const JSON: &str = "application/json; charset=utf-8";
const MAX_REQUEST: usize = 12 * 1024 * 1024;
const PLANNER: &str = include_str!("../docs/cloud/planejador.html");
const POLICY: &str = "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'";

type Reply = Response<Full<Bytes>>;

struct App {
    wordpress: Option<Bridge>,
    store: Store,
    host: String,
    site_port: u16,
    metrics: Mutex<Metrics>,
    changing: Arc<Semaphore>,
}

fn reply(status: u16, mime: &'static str, body: impl Into<Bytes>) -> Reply {
    Response::builder()
        .status(status)
        .header(header::CONTENT_TYPE, mime)
        .header(header::CACHE_CONTROL, "no-store")
        .header(header::X_CONTENT_TYPE_OPTIONS, "nosniff")
        .header(header::CONTENT_SECURITY_POLICY, POLICY)
        .header(header::REFERRER_POLICY, "no-referrer")
        .body(Full::new(body.into()))
        .expect("static HTTP headers")
}

fn fail(status: u16, code: &'static str) -> Reply {
    let mut response = reply(status, TEXT, code);
    response
        .headers_mut()
        .insert("x-oceano-error", HeaderValue::from_static(code));
    response
}

fn unavailable() -> Reply {
    fail(503, "failed")
}

fn header(req: &Request<Incoming>, name: HeaderName) -> Option<&str> {
    let mut values = req.headers().get_all(name).iter();
    let value = values.next()?.to_str().ok()?;
    values.next().is_none().then_some(value)
}

fn planner() -> Reply {
    let Some((_, hash)) = PLANNER.split_once("script-src 'sha256-") else {
        return unavailable();
    };
    let Some((hash, _)) = hash.split_once('\'') else {
        return unavailable();
    };
    if hash.len() != 44
        || !hash
            .bytes()
            .all(|c| c.is_ascii_alphanumeric() || b"+/=".contains(&c))
    {
        return unavailable();
    }
    let policy = format!(
        "default-src 'none'; img-src data:; script-src 'sha256-{hash}'; style-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'none'; base-uri 'none'"
    );
    let mut response = reply(200, HTML, PLANNER);
    response.headers_mut().insert(
        header::CONTENT_SECURITY_POLICY,
        policy.parse().expect("base64 hash"),
    );
    response
}

#[derive(Deserialize)]
#[serde(rename_all = "lowercase")]
enum Action {
    Upload,
    Edit,
    Activate,
    Remove,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Change {
    command: Action,
    id: String,
    base: Option<String>,
    #[serde(default, deserialize_with = "uploads")]
    files: Option<Vec<Upload>>,
}

// Stop allocating as soon as an upload exceeds the file count. Using a typed struct
// also avoids buffering an arbitrary JSON tree to dispatch on the command field.
fn uploads<'de, D: Deserializer<'de>>(d: D) -> Result<Option<Vec<Upload>>, D::Error> {
    struct Files;
    impl<'de> Visitor<'de> for Files {
        type Value = Option<Vec<Upload>>;
        fn expecting(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
            f.write_str("arquivos")
        }
        fn visit_seq<S: SeqAccess<'de>>(self, mut seq: S) -> Result<Self::Value, S::Error> {
            let mut items = Vec::new();
            while let Some(item) = seq.next_element()? {
                items.push(item);
                if items.len() > crate::files::MAX_FILES {
                    return Err(serde::de::Error::custom("limite de arquivos"));
                }
            }
            Ok(Some(items))
        }
    }
    d.deserialize_seq(Files)
}

fn apply(store: &Store, body: Bytes) -> Result<()> {
    let change: Change = serde_json::from_slice(&body)?;
    drop(body);
    let id = Id::try_from(change.id)?;
    match (change.command, change.files, change.base) {
        (Action::Upload, Some(files), None) => store.upload(&id, files, None),
        (Action::Edit, Some(files), Some(base)) => store.upload(&id, files, Some(&base)),
        (Action::Activate, None, None) => store.activate(&id),
        (Action::Remove, None, None) => store.remove(&id),
        _ => anyhow::bail!("parâmetros incompatíveis com a operação"),
    }
}

enum Job {
    Change,
    WordPress,
    ReadDraft,
}

async fn change(app: Arc<App>, req: Request<Incoming>, job: Job) -> Reply {
    if header(&req, header::ORIGIN) != Some(&format!("http://{}", app.host))
        || header(&req, header::CONTENT_TYPE) != Some("application/json")
    {
        return fail(403, "failed");
    }
    let token = header(&req, header::AUTHORIZATION)
        .and_then(|s| s.strip_prefix("Bearer "))
        .unwrap_or("")
        .to_owned();
    let auth = Arc::clone(&app);
    match spawn_blocking(move || auth.store.matches_key(token.as_bytes())).await {
        Ok(Ok(Some(true))) => (),
        Ok(Ok(None)) => return fail(403, "noKey"),
        _ => return fail(403, "badKey"),
    }
    let max = match job {
        Job::Change => MAX_REQUEST,
        Job::WordPress | Job::ReadDraft => 256,
    };
    if header(&req, header::CONTENT_LENGTH)
        .and_then(|v| v.parse::<usize>().ok())
        .is_none_or(|n| n > max)
        || req.headers().contains_key(header::TRANSFER_ENCODING)
    {
        return fail(413, "fileLimit");
    }
    let Ok(permit) = Arc::clone(&app.changing).try_acquire_owned() else {
        return fail(409, "busy");
    };
    let Ok(body) = Limited::new(req.into_body(), max).collect().await else {
        return fail(413, "fileLimit");
    };
    // Keep the permit until the filesystem operation finishes even if the client goes away.
    match spawn_blocking(move || -> Result<Reply> {
        let _guard = permit;
        let bytes = body.to_bytes();
        match job {
            Job::ReadDraft => {
                anyhow::ensure!(bytes.as_ref() == b"{}", "parâmetros inválidos");
                return Ok(reply(200, JSON, app.store.draft()?));
            }
            Job::WordPress => app
                .wordpress
                .as_ref()
                .context("integração desativada")?
                .submit(&bytes)?,
            Job::Change => apply(&app.store, bytes)?,
        }
        Ok(reply(204, TEXT, ""))
    })
    .await
    {
        Ok(Ok(response)) => response,
        Ok(Err(e)) => {
            let problem = e.downcast_ref::<Problem>();
            let status = if matches!(problem, Some(Problem::Busy | Problem::Stale)) {
                409
            } else {
                400
            };
            fail(status, problem.map_or("failed", Problem::code))
        }
        Err(_) => unavailable(),
    }
}

async fn admin(app: Arc<App>, req: Request<Incoming>) -> Reply {
    if header(&req, header::HOST) != Some(app.host.as_str()) || req.uri().authority().is_some() {
        return fail(403, "failed");
    }
    let url = req.uri().path_and_query().map_or("", |s| s.as_str());
    if req.method() == Method::POST {
        let job = match url {
            "/change" => Job::Change,
            "/wordpress" => Job::WordPress,
            "/files" => Job::ReadDraft,
            _ => return fail(405, "failed"),
        };
        return change(app, req, job).await;
    }
    if !matches!(*req.method(), Method::GET | Method::HEAD) {
        return fail(405, "failed");
    }
    match url {
        "/health" => reply(200, TEXT, "ok"),
        "/favicon.ico" | "/simbolo.svg" => reply(
            200,
            "image/svg+xml",
            include_str!("../branding/oceanohub/simbolo.svg"),
        ),
        "/marca.svg" => reply(
            200,
            "image/svg+xml",
            include_str!("../branding/oceanohub/marca.svg"),
        ),
        "/planner" => planner(),
        "/ui.js" => reply(200, JS, include_str!("ui.js")),
        "/ui.css" => reply(200, "text/css; charset=utf-8", include_str!("ui.css")),
        "/language.mjs" => reply(200, JS, include_str!("language.mjs")),
        "/domain.mjs" => reply(200, JS, include_str!("domain.mjs")),
        "/wordpress.mjs" => reply(200, JS, include_str!("wordpress.mjs")),
        "/files.mjs" => reply(200, JS, include_str!("files.mjs")),
        "/start.mjs" => reply(200, JS, include_str!("start.mjs")),
        "/wordpress" => spawn_blocking(move || match &app.wordpress {
            None => reply(200, JSON, "null"),
            Some(bridge) => match bridge.snapshot() {
                Ok(json) => reply(200, JSON, json),
                Err(_) => unavailable(),
            },
        })
        .await
        .unwrap_or_else(|_| unavailable()),
        "/metrics" => spawn_blocking(move || -> Result<Reply> {
            let mut metrics = app
                .metrics
                .lock()
                .map_err(|_| anyhow::anyhow!("métricas indisponíveis"))?;
            let data = metrics.sample(&app.store.root)?;
            Ok(reply(200, JSON, serde_json::to_vec(&data)?))
        })
        .await
        .ok()
        .and_then(Result::ok)
        .unwrap_or_else(unavailable),
        "/" => {
            let language = header(&req, header::ACCEPT_LANGUAGE)
                .unwrap_or("")
                .to_owned();
            spawn_blocking(move || -> Result<Reply> {
                let html = panel::render(&app.store.history()?, &language, app.site_port)?;
                let mut response = reply(200, HTML, html);
                response
                    .headers_mut()
                    .insert(header::VARY, HeaderValue::from_static("Accept-Language"));
                Ok(response)
            })
            .await
            .ok()
            .and_then(Result::ok)
            .unwrap_or_else(unavailable)
        }
        _ => url
            .strip_prefix("/lang/")
            .and_then(|s| s.strip_suffix(".json"))
            .and_then(panel::dictionary)
            .map_or_else(|| fail(404, "failed"), |body| reply(200, JSON, body)),
    }
}

async fn site(app: Arc<App>, req: Request<Incoming>) -> Reply {
    if !matches!(*req.method(), Method::GET | Method::HEAD) {
        return reply(405, TEXT, "");
    }
    let Ok(raw) = percent_decode_str(req.uri().path()).decode_utf8() else {
        return reply(404, TEXT, "");
    };
    let Some(name) = raw.strip_prefix('/') else {
        return reply(404, TEXT, "");
    };
    let mut name = name.to_owned();
    if raw.ends_with('/') {
        name.push_str("index.html")
    }
    match spawn_blocking(move || app.store.serve_file(&name)).await {
        Ok(Ok((mime, data))) => reply(200, mime, data),
        _ => reply(404, TEXT, ""),
    }
}

#[derive(Clone, Copy)]
enum Listener {
    Admin,
    Site,
}

async fn listen(socket: TcpListener, app: Arc<App>, kind: Listener) -> Result<()> {
    // Independent connection budgets keep the private panel usable during public traffic.
    let clients = Arc::new(Semaphore::new(match kind {
        Listener::Admin => 12,
        Listener::Site => 8,
    }));
    loop {
        let permit = Arc::clone(&clients).acquire_owned().await?;
        let (stream, _) = match socket.accept().await {
            Ok(pair) => pair,
            Err(e)
                if matches!(
                    e.kind(),
                    std::io::ErrorKind::ConnectionAborted | std::io::ErrorKind::Interrupted
                ) =>
            {
                continue;
            }
            Err(e) => return Err(e.into()),
        };
        let app = Arc::clone(&app);
        tokio::spawn(async move {
            let _guard = permit;
            let service = service_fn(move |req| {
                let app = Arc::clone(&app);
                async move {
                    Ok::<_, Infallible>(match kind {
                        Listener::Admin => admin(app, req).await,
                        Listener::Site => site(app, req).await,
                    })
                }
            });
            let mut server = http1::Builder::new();
            server
                .timer(TokioTimer::new())
                .header_read_timeout(Duration::from_secs(10))
                .max_buf_size(32 * 1024)
                .max_headers(64)
                .keep_alive(false);
            let _ = timeout(
                Duration::from_secs(60),
                server.serve_connection(TokioIo::new(stream), service),
            )
            .await;
        });
    }
}

async fn shutdown() -> Result<()> {
    #[cfg(unix)]
    {
        use tokio::signal::unix::{SignalKind, signal};
        let mut term = signal(SignalKind::terminate())?;
        tokio::select! {_=term.recv()=>(),ok=tokio::signal::ctrl_c()=>ok?}
    }
    #[cfg(not(unix))]
    tokio::signal::ctrl_c().await?;
    Ok(())
}

pub(super) async fn serve(
    store: Store,
    admin_port: u16,
    site_port: u16,
    installed: bool,
    desktop: bool,
) -> Result<()> {
    let dashboard = TcpListener::bind((Ipv4Addr::LOCALHOST, admin_port))
        .await
        .context("porta do painel indisponível")?;
    let public = TcpListener::bind((Ipv4Addr::LOCALHOST, site_port))
        .await
        .context("porta do site indisponível")?;
    let host = dashboard.local_addr()?.to_string();
    let site = public.local_addr()?;
    let app = Arc::new(App {
        wordpress: if installed {
            std::env::var_os("OCEANO_WORDPRESS").map(Bridge::new)
        } else {
            None
        },
        store,
        host,
        site_port: site.port(),
        metrics: Mutex::new(Metrics::new()),
        changing: Arc::new(Semaphore::new(1)),
    });
    println!("Painel http://{}\nSite http://{site}", app.host);
    std::io::stdout().flush()?;
    if desktop {
        // Only after both sockets have bound. Never put credentials in a URL.
        #[cfg(windows)]
        if let Some(root) = std::env::var_os("SystemRoot") {
            let _ = std::process::Command::new(std::path::PathBuf::from(root).join("explorer.exe"))
                .arg(format!("http://{}/", app.host))
                .spawn();
        }
    }
    tokio::select! {
        result=listen(dashboard,Arc::clone(&app),Listener::Admin)=>result,
        result=listen(public,app,Listener::Site)=>result,
        result=shutdown()=>result,
    }
}
