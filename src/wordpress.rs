//! Optional local, single-site WordPress bridge. No shell, HTTP client, PHP or
//! elevated privileges in the Rust server. The public listener has no bridge.
use crate::{Problem, cli, files};
use anyhow::{Result, ensure};
use serde::{Deserialize, Serialize};
use std::{ffi::OsString, fs, io::Write, path::PathBuf};

pub(super) struct Bridge(PathBuf);

#[derive(Clone, Copy, Deserialize, Serialize, PartialEq)]
#[serde(rename_all = "lowercase")]
enum Profile {
    Site,
    Blog,
    Shop,
}

#[derive(Clone, Copy, Deserialize, Serialize)]
#[serde(rename_all = "lowercase")]
enum Command {
    Site,
    Blog,
    Shop,
    Pause,
    Resume,
    Backup,
    Check,
}

#[derive(Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
struct Ticket {
    command: Command,
    revision: u32,
}

#[derive(Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
struct Status {
    domain: String,
    revision: u32,
    profile: Option<Profile>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    preferred: Option<Profile>,
    installed: bool,
    live: bool,
    version: String,
    commerce: String,
    backup: u32,
    failed: bool,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    https: Option<bool>,
    #[serde(skip_deserializing)]
    pending: bool,
}

impl Status {
    fn allows(&self, command: Command) -> bool {
        let can_install = |profile| !self.installed && self.profile.is_none_or(|p| p == profile);
        match command {
            Command::Site => can_install(Profile::Site),
            Command::Blog => can_install(Profile::Blog),
            Command::Shop => can_install(Profile::Shop),
            Command::Pause => self.live,
            Command::Resume => self.installed && !self.live,
            Command::Check | Command::Backup => self.installed,
        }
    }
}

impl Bridge {
    pub(super) fn new(path: OsString) -> Self {
        Self(path.into())
    }

    fn status(&self) -> Result<Status> {
        ensure!(self.0.is_absolute(), "diretório local inválido");
        for path in [self.0.clone(), self.0.join("status"), self.0.join("inbox")] {
            files::check_entry(&fs::symlink_metadata(path)?, true, false)?;
        }
        let mut state: Status =
            serde_json::from_slice(&files::read_bridge_status(&self.0.join("status"))?)?;
        ensure!(
            state.domain == state.domain.trim().to_ascii_lowercase(),
            "domínio inválido"
        );
        cli::caddyfile(&state.domain)?;
        for v in [&state.version, &state.commerce] {
            ensure!(
                v.len() <= 24 && v.bytes().all(|b| b.is_ascii_digit() || b == b'.'),
                "versão inválida"
            );
        }
        ensure!(
            (!state.live || state.installed) && (!state.installed || state.profile.is_some()),
            "estado inválido"
        );
        state.pending = files::exists(&self.0.join("inbox/request.json"))?;
        Ok(state)
    }

    pub(super) fn snapshot(&self) -> Result<Vec<u8>> {
        Ok(serde_json::to_vec(&self.status()?)?)
    }

    pub(super) fn submit(&self, bytes: &[u8]) -> Result<()> {
        let ticket: Ticket = serde_json::from_slice(bytes)?;
        let state = self.status()?;
        ensure!(
            !state.pending && state.revision == ticket.revision,
            Problem::Busy
        );
        ensure!(state.allows(ticket.command), "operação incompatível");
        let dir = self.0.join("inbox");
        let mut file = tempfile::NamedTempFile::new_in(&dir)?;
        // Linux setup gives only the worker and the panel access to this setgid directory.
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            file.as_file()
                .set_permissions(fs::Permissions::from_mode(0o640))?;
        }
        file.write_all(&serde_json::to_vec(&ticket)?)?;
        file.as_file().sync_all()?;
        if let Err(e) = file.persist_noclobber(dir.join("request.json")) {
            if e.error.kind() == std::io::ErrorKind::AlreadyExists {
                return Err(Problem::Busy.into());
            }
            return Err(e.error.into());
        }
        files::sync_dir(&dir)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    const READY: &str = r#"{"domain":"loja.minhaempresa.com.br","profile":null,"installed":false,"live":false,"revision":4,"backup":0,"version":"","commerce":"","failed":false}"#;

    fn setup() -> (tempfile::TempDir, Bridge) {
        let tmp = tempfile::tempdir().unwrap();
        let root = tmp.path();
        fs::create_dir(root.join("status")).unwrap();
        fs::create_dir(root.join("inbox")).unwrap();
        fs::write(root.join("status/status.json"), READY).unwrap();
        let bridge = Bridge(root.to_owned());
        (tmp, bridge)
    }

    #[test]
    fn queue_is_single_use_and_has_no_user_supplied_arguments() {
        let (tmp, bridge) = setup();
        for body in [
            r#"{"command":"shop","revision":3}"#,
            r#"{"command":"shop","revision":4,"path":"other"}"#,
            r#"{"command":"resume","revision":4}"#,
            r#"{"command":"remove","revision":4}"#,
        ] {
            assert!(bridge.submit(body.as_bytes()).is_err());
        }
        let ticket = br#"{"command":"blog","revision":4}"#;
        bridge.submit(ticket).unwrap();
        assert!(bridge.status().unwrap().pending);
        assert!(bridge.submit(ticket).is_err());
        assert_eq!(
            fs::read(tmp.path().join("inbox/request.json")).unwrap(),
            ticket
        );
    }

    #[test]
    fn reject_untrusted_status_and_mixed_install_profiles() {
        let (tmp, bridge) = setup();
        let path = tmp.path().join("status/status.json");
        for bad in [
            READY.replace("loja.minhaempresa.com.br", "127.0.0.1:3420"),
            READY.replace("loja.minhaempresa.com.br", "ex.net/index.php"),
            READY.replace("\"version\":\"\"", "\"version\":\"<img>\""),
            READY.replace("\"backup\":0", "\"secret\":\"data\""),
            "x".repeat(2049),
        ] {
            fs::write(&path, bad).unwrap();
            assert!(bridge.snapshot().is_err());
        }
        fs::write(&path, READY.replace("null", "\"shop\"")).unwrap();
        assert!(
            bridge
                .submit(br#"{"command":"blog","revision":4}"#)
                .is_err()
        );
        bridge
            .submit(br#"{"command":"shop","revision":4}"#)
            .unwrap();
    }
}
