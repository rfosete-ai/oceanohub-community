//! Keep the HTTP boundary under test with the exact shipped executable.
use serde_json::{Value, json};
use std::{
    fs,
    io::{BufRead, BufReader, Read, Write},
    net::{SocketAddr, TcpStream},
    process::{Child, Command, Stdio},
    time::Duration,
};

struct Server {
    child: Child,
    data: tempfile::TempDir,
    admin: SocketAddr,
    site: SocketAddr,
}
struct Response {
    status: u16,
    headers: String,
    body: Vec<u8>,
}

impl Drop for Server {
    fn drop(&mut self) {
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

impl Server {
    fn open() -> Self {
        let data = tempfile::tempdir().unwrap();
        let child = Command::new(env!("CARGO_BIN_EXE_oceanohub"))
            .current_dir(data.path())
            .env("OCEANO_HOME", data.path())
            .args(["serve", "--admin-port", "0", "--site-port", "0"])
            .stdout(Stdio::piped())
            .spawn()
            .unwrap();
        let empty = SocketAddr::from(([127, 0, 0, 1], 0));
        let mut server = Self {
            child,
            data,
            admin: empty,
            site: empty,
        };
        let mut lines = BufReader::new(server.child.stdout.take().unwrap()).lines();
        let mut address = |prefix: &str| {
            let line = lines.next().unwrap().unwrap();
            let addr: SocketAddr = line.strip_prefix(prefix).unwrap().parse().unwrap();
            assert!(addr.ip().is_loopback());
            addr
        };
        server.admin = address("Painel http://");
        server.site = address("Site http://");
        assert_ne!(server.admin, server.site);
        server
    }
    fn save_key(&self) {
        fs::write(self.data.path().join("admin.key"), "c".repeat(64)).unwrap();
    }
    fn change(&self, payload: &Value) -> Response {
        request(
            self.admin,
            "POST",
            "/change",
            &self.headers(),
            &payload.to_string(),
        )
    }
    fn headers(&self) -> String {
        format!(
            "Origin: http://{}\r\nAuthorization: Bearer {}\r\nContent-Type: application/json\r\n",
            self.admin,
            "c".repeat(64)
        )
    }
}

fn request(addr: SocketAddr, method: &str, path: &str, headers: &str, body: &str) -> Response {
    let mut socket = TcpStream::connect_timeout(&addr, Duration::from_secs(10)).unwrap();
    socket
        .set_read_timeout(Some(Duration::from_secs(10)))
        .unwrap();
    write!(socket,"{method} {path} HTTP/1.1\r\nHost: {addr}\r\nConnection: close\r\n{headers}Content-Length: {}\r\n\r\n{body}",body.len()).unwrap();
    let mut response = Vec::new();
    socket.read_to_end(&mut response).unwrap();
    let end = response.windows(4).position(|w| w == b"\r\n\r\n").unwrap();
    let headers = String::from_utf8_lossy(&response[..end]).to_ascii_lowercase();
    let status = headers
        .split_ascii_whitespace()
        .nth(1)
        .unwrap()
        .parse()
        .unwrap();
    Response {
        status,
        headers,
        body: response.split_off(end + 4),
    }
}
fn get(addr: SocketAddr, path: &str) -> Response {
    request(addr, "GET", path, "", "")
}
fn upload(id: &str) -> Value {
    json!({"command":"upload","id":id,"files":[{"path":"index.html","contentBase64":"bm92bw=="},
        {"path":"a/index.html","contentBase64":"b2s="}]})
}

#[test]
fn private_routes_are_isolated_and_admin_requires_one_local_host() {
    let s = Server::open();
    assert_eq!(get(s.admin, "/health").body, b"ok");
    for path in [
        "/metrics",
        "/ui.css",
        "/ui.js",
        "/lang/en.json",
        "/planner",
        "/language.mjs",
        "/health",
    ] {
        assert_eq!(get(s.admin, path).status, 200, "{path}");
        assert_eq!(get(s.site, path).status, 404, "{path}");
    }
    assert_eq!(get(s.admin, "/admin.key").status, 404);
    assert_eq!(
        request(s.admin, "GET", "/", "Host: other.invalid\r\n", "").status,
        403
    );
    assert_eq!(request(s.admin, "POST", "/", "", "").status, 405);
    assert_eq!(request(s.site, "POST", "/change", "", "").status, 405);
    let metrics: Value = serde_json::from_slice(&get(s.admin, "/metrics").body).unwrap();
    assert_eq!(metrics["runtime"], "rust");
    assert!(metrics["memory"].as_u64().unwrap() > 0);
    let html = get(s.admin, "/");
    for policy in [
        "cache-control: no-store",
        "x-content-type-options: nosniff",
        "frame-ancestors 'none'",
        "vary: accept-language",
    ] {
        assert!(html.headers.contains(policy), "{policy}");
    }
}

#[test]
fn private_changes_need_the_origin_json_and_a_single_bearer_key() {
    let s = Server::open();
    let cmd = upload("edition");
    let response = s.change(&cmd);
    assert_eq!(response.status, 403);
    assert!(response.headers.contains("x-oceano-error: nokey"));
    s.save_key();
    let headers = s.headers();
    for h in [
        headers.replace(&s.admin.to_string(), &s.site.to_string()),
        headers.replace("Bearer ", ""),
        headers.replace("application/json", "text/plain"),
        headers.replace(&"c".repeat(64), &"d".repeat(64)),
        format!("{headers}Authorization: Bearer invalid\r\n"),
        format!("{headers}Origin: http://{}\r\n", s.admin),
    ] {
        assert_eq!(
            request(s.admin, "POST", "/change", &h, &cmd.to_string()).status,
            403
        );
    }
    for path in [
        ".env",
        "private.key",
        "../index.html",
        "server.mjs",
        "node_modules/a.js",
        "..\\file.txt",
        "hidden/.git/a.txt",
        "INDEX.html",
    ] {
        let mut bad = cmd.clone();
        bad["files"][1]["path"] = json!(path);
        assert_eq!(s.change(&bad).status, 400, "{path}");
    }
    for bad in [
        json!({"command":"unknown","id":"edition"}),
        json!({"command":"upload","id":"edition","files":[]}),
        json!({"command":"upload","id":"edition","files":[{"path":"index.html","contentBase64":"?"}]}),
        json!({"command":"upload","id":"edition","files":[{"path":"a.txt","contentBase64":"YQ=="}]}),
        upload("../test"),
    ] {
        assert_eq!(s.change(&bad).status, 400)
    }
    assert!(!s.data.path().join("active.json").exists());
    let lock = s.data.path().join("writer.lock");
    fs::write(&lock, b"held").unwrap();
    assert_eq!(s.change(&cmd).status, 409);
    fs::remove_file(lock).unwrap();
    assert_eq!(s.change(&cmd).status, 204);
    assert!(s.change(&cmd).headers.contains("x-oceano-error: duplicate"));
    assert_eq!(s.change(&upload("v2")).status, 204);
    assert_eq!(
        s.change(&json!({"command":"activate","id":"edition"}))
            .status,
        204
    );
    assert_eq!(
        s.change(&json!({"command":"remove","id":"edition"})).status,
        400
    );
    assert_eq!(s.change(&json!({"command":"remove","id":"v2"})).status, 204);
    let html = String::from_utf8(get(s.admin, "/").body).unwrap();
    assert!(!html.contains(&"c".repeat(64)));
    assert!(!s.data.path().join("release-v2").exists());
}

#[test]
fn public_reader_only_serves_manifest_files_with_verified_bytes() {
    let s = Server::open();
    s.save_key();
    assert_eq!(s.change(&upload("v1")).status, 204);
    let folder = s.data.path().join("release-v1/files");
    fs::write(folder.join("extra.txt"), "ignored").unwrap();
    for path in [
        "/active.json",
        "/extra.txt",
        "/admin.key",
        "/.env",
        "/%2e%2e%2factive.json",
        "//index.html",
        "/a%5cindex.html",
        "/%ff",
        "/%00.html",
    ] {
        assert_eq!(get(s.site, path).status, 404, "{path}");
    }
    assert_eq!(get(s.site, "/?query").body, b"novo");
    assert_eq!(get(s.site, "/a/").body, b"ok");
    let head = request(s.site, "HEAD", "/", "", "");
    assert!(head.body.is_empty() && head.headers.contains("content-length: 4"));
    fs::write(folder.join("index.html"), b"edit").unwrap();
    assert_eq!(get(s.site, "/").status, 404);
}
