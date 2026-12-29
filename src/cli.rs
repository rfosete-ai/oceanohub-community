use crate::{
    releases::{Id, Store},
    web,
};
use anyhow::{Context, Result, bail, ensure};
use std::{env, ffi::OsString, path::PathBuf};

const HELP: &str = "OceanoHub Community · https://oceanohub.com/apps/oceanohub-community/
  oceanohub demo                 Demonstração em .oceano-demo
  oceanohub init                 Prepara a chave e o primeiro site
  oceanohub key                  Cria uma chave sem substituir a existente
  oceanohub publish ID PASTA     Publica arquivos estáticos
  oceanohub list                 Lista as versões
  oceanohub activate ID          Ativa uma versão guardada
  oceanohub remove ID            Remove uma versão inativa
  oceanohub check                Confere a chave, o histórico e os arquivos
  oceanohub serve                Painel em 127.0.0.1:3420 e site em 127.0.0.1:8080
  oceanohub domain DOMÍNIO       Mostra a configuração do Caddy
  oceanohub --version            Mostra a versão

Dados em OCEANO_HOME ou .oceano. A demonstração usa um diretório independente.
Portas opcionais de serve e demo: --admin-port PORTA --site-port PORTA.";

pub(super) fn caddyfile(input: &str) -> Result<String> {
    let host = input.trim().to_ascii_lowercase();
    let valid = host.len() <= 253
        && host.split('.').all(|label| {
            !label.is_empty()
                && label.len() <= 63
                && !label.starts_with('-')
                && !label.ends_with('-')
                && label
                    .bytes()
                    .all(|b| b.is_ascii_alphanumeric() || b == b'-')
        });
    let mut labels = host.rsplit('.');
    let suffix = labels.next().unwrap_or_default();
    let domain = labels.next();
    ensure!(
        valid
            && domain.is_some()
            && suffix.len() >= 2
            && (suffix.bytes().all(|b| b.is_ascii_lowercase()) || suffix.starts_with("xn--"))
            && !matches!(
                suffix,
                "local" | "localhost" | "internal" | "invalid" | "test" | "example" | "onion"
            )
            && !(domain == Some("example") && matches!(suffix, "com" | "net" | "org")),
        "use um domínio público completo em ASCII, sem protocolo, porta ou caminho"
    );
    Ok(format!(
        "{host} {{\n\tencode gzip\n\treverse_proxy 127.0.0.1:8080\n}}\n"
    ))
}

fn ports(args: &[OsString]) -> Result<(u16, u16)> {
    let mut admin = None;
    let mut site = None;
    for pair in args.chunks(2) {
        let [name, value] = pair else {
            bail!("informe uma porta")
        };
        let dest = match name.to_str() {
            Some("--admin-port") => &mut admin,
            Some("--site-port") => &mut site,
            _ => bail!("opção de porta inválida"),
        };
        ensure!(dest.is_none(), "porta repetida");
        *dest = Some(value.to_str().context("porta inválida")?.parse::<u16>()?);
    }
    Ok((admin.unwrap_or(3420), site.unwrap_or(8080)))
}

pub(super) fn run(args: Vec<OsString>) -> Result<()> {
    // Opening the Windows executable from Explorer starts a loopback-only demo.
    // Explicit CLI calls and redirected help remain non-interactive.
    #[cfg(windows)]
    let desktop = args.is_empty() && std::io::IsTerminal::is_terminal(&std::io::stdout());
    #[cfg(not(windows))]
    let desktop = false;
    let args = if desktop {
        vec![OsString::from("demo")]
    } else {
        args
    };
    let [name, tail @ ..] = args.as_slice() else {
        println!("{HELP}");
        return Ok(());
    };
    let cmd = name.to_str().context("comando inválido")?;
    match (cmd, tail) {
        ("--version" | "-V", []) => {
            println!("OceanoHub Community {} (Rust)", env!("CARGO_PKG_VERSION"));
            return Ok(());
        }
        ("--help" | "help" | "-h", []) => {
            println!("{HELP}");
            return Ok(());
        }
        ("domain", [host]) => {
            print!("{}", caddyfile(host.to_str().context("domínio inválido")?)?);
            return Ok(());
        }
        ("serve" | "demo", _)
        | ("init" | "key" | "list" | "check", [])
        | ("publish", [_, _])
        | ("remove" | "activate", [_]) => {}
        _ => bail!("parâmetros incorretos. Consulte oceanohub --help"),
    }
    let dir = if cmd == "demo" {
        if desktop {
            env::current_exe()?
                .parent()
                .context("pasta do programa indisponível")?
                .join(".oceano-demo")
        } else {
            PathBuf::from(".oceano-demo")
        }
    } else {
        env::var_os("OCEANO_HOME")
            .filter(|v| !v.is_empty())
            .map_or_else(|| PathBuf::from(".oceano"), PathBuf::from)
    };
    let store = Store::open(
        &dir,
        matches!(cmd, "demo" | "init" | "key" | "publish" | "serve"),
    )?;
    if matches!(cmd, "demo" | "init") {
        store.initialize()?;
        println!(
            "Chave de administração em {}",
            dir.join("admin.key").display()
        );
    }
    let id = || -> Result<Id> {
        Ok(Id::try_from(
            tail[0]
                .to_str()
                .context("identificador inválido")?
                .to_owned(),
        )?)
    };
    match cmd {
        "init" => (),
        "key" => {
            store.key()?;
            println!("Chave criada em {}", dir.join("admin.key").display())
        }
        "list" => {
            for item in store.history()? {
                println!(
                    "{}\t{}\t{}\t{}",
                    item.id,
                    item.created_at,
                    item.status(),
                    item.total
                );
            }
        }
        "check" => {
            store.check()?;
            println!("OK · chave, histórico e integridade dos arquivos")
        }
        "publish" => {
            let id = id()?;
            store.publish(&id, tail[1].as_ref())?;
            println!("Publicada {id}")
        }
        "activate" => {
            let id = id()?;
            store.activate(&id)?;
            println!("Ativa {id}")
        }
        "remove" => {
            let id = id()?;
            store.remove(&id)?;
            println!("Removida {id}")
        }
        "demo" | "serve" => {
            let (admin, site) = if desktop { (0, 0) } else { ports(tail)? };
            tokio::runtime::Builder::new_current_thread()
                .enable_all()
                .max_blocking_threads(6)
                .build()?
                .block_on(web::serve(store, admin, site, cmd == "serve", desktop))?;
        }
        _ => bail!("comando inválido"),
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn domain_is_a_public_name_and_never_an_admin_proxy() {
        assert_eq!(
            caddyfile(" LOJA.SEUSITE.COM.BR ").unwrap(),
            "loja.seusite.com.br {\n\tencode gzip\n\treverse_proxy 127.0.0.1:8080\n}\n"
        );
        for host in [
            "example.org",
            "a.example.com",
            "127.0.0.1",
            "a.co:443",
            "a..com",
            "site.test",
            "a.com/",
            "*.com",
            "a.io\nb.io",
            "a.-co",
            "me.local",
            "no",
            "https://a.com",
        ] {
            assert!(caddyfile(host).is_err(), "{host}")
        }
    }
}
