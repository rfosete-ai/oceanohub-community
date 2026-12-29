//! Filesystem boundary shared by the CLI, HTTP uploads and the public reader.
use crate::Problem::{BadPath, FileLimit};
use anyhow::{Context, Result, ensure};
use std::fs::{self, File, Metadata, OpenOptions};
use std::io::{ErrorKind, Read, Write};
use std::path::{Component, Path, PathBuf};
use tempfile::Builder;

pub(crate) const MAX_BYTES: usize = 8 * 1024 * 1024;
pub(crate) const MAX_FILES: usize = 1000;
pub(crate) const MAX_RELEASES: usize = 24;

pub(crate) fn component(part: &str) -> Result<()> {
    ensure!(
        !part.is_empty()
            && !part.starts_with('.')
            && !part.ends_with(['.', ' '])
            && part.encode_utf16().count() <= 255
            && !part.eq_ignore_ascii_case("node_modules")
            && !part
                .contains(|c: char| c <= '\u{1f}' || c == '\u{7f}' || r#"\:"<>|?*"#.contains(c)),
        BadPath
    );
    let base = part
        .split('.')
        .next()
        .unwrap_or_default()
        .trim_end()
        .to_ascii_uppercase();
    let serial = base
        .strip_prefix("COM")
        .or_else(|| base.strip_prefix("LPT"));
    ensure!(
        !matches!(
            base.as_str(),
            "CON" | "PRN" | "AUX" | "NUL" | "CONIN$" | "CONOUT$"
        ) && !serial.is_some_and(|d| matches!(
            d,
            "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "¹" | "²" | "³"
        )),
        BadPath
    );
    Ok(())
}

pub(crate) fn mime(name: &str) -> Result<&'static str> {
    ensure!(name.encode_utf16().count() <= 1024, BadPath);
    for part in name.split('/') {
        component(part)?;
    }
    Ok(match name.rsplit_once('.').map(|(_, ext)| ext) {
        Some("html") => "text/html; charset=utf-8",
        Some("css") => "text/css",
        Some("js") => "text/javascript",
        Some("json") => "application/json",
        Some("png") => "image/png",
        Some("jpg" | "jpeg") => "image/jpeg",
        Some("svg") => "image/svg+xml",
        Some("webp") => "image/webp",
        Some("ico") => "image/x-icon",
        Some("woff2") => "font/woff2",
        Some("txt") => "text/plain; charset=utf-8",
        _ => return Err(BadPath.into()),
    })
}

pub(crate) fn check_entry(info: &Metadata, directory: bool, owned: bool) -> Result<()> {
    ensure!(
        if directory {
            info.is_dir()
        } else {
            info.is_file()
        },
        BadPath
    );
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        ensure!(directory || info.nlink() == 1, BadPath);
        if owned {
            ensure!(
                info.uid() == rustix::process::geteuid().as_raw() && info.mode() & 0o022 == 0,
                BadPath
            );
        }
    }
    #[cfg(windows)]
    {
        use std::os::windows::fs::MetadataExt;
        const FILE_ATTRIBUTE_REPARSE_POINT: u32 = 0x400;
        ensure!(
            info.file_attributes() & FILE_ATTRIBUTE_REPARSE_POINT == 0,
            BadPath
        );
        let _ = owned; // Windows uses the parent directory ACL.
    }
    Ok(())
}

pub(crate) fn private_dir(path: &Path) -> Result<()> {
    #[cfg(unix)]
    {
        use std::os::unix::fs::DirBuilderExt;
        fs::DirBuilder::new().mode(0o700).create(path)?;
    }
    #[cfg(not(unix))]
    fs::create_dir(path)?;
    Ok(())
}

/// Check each existing ancestor before creating anything under it.
pub(crate) fn directory(path: &Path, create: bool) -> Result<PathBuf> {
    ensure!(!path.as_os_str().is_empty(), BadPath);
    let full = std::path::absolute(path)?;
    let mut current = PathBuf::new();
    for part in full.components() {
        current.push(part);
        if !matches!(part, Component::Normal(_)) {
            continue;
        }
        match fs::symlink_metadata(&current) {
            Ok(meta) => check_entry(&meta, true, false)?,
            Err(e) if e.kind() == ErrorKind::NotFound && create => private_dir(&current)?,
            Err(e) => return Err(e.into()),
        }
    }
    let root = current.canonicalize()?;
    ensure!(root.parent().is_some(), BadPath);
    check_dir(&root)?;
    Ok(root)
}

pub(crate) fn check_dir(path: &Path) -> Result<()> {
    check_entry(&fs::symlink_metadata(path)?, true, true)
}

pub(crate) fn exists(path: &Path) -> Result<bool> {
    match fs::symlink_metadata(path) {
        Ok(_) => Ok(true),
        Err(e) if e.kind() == ErrorKind::NotFound => Ok(false),
        Err(e) => Err(e.into()),
    }
}

pub(crate) fn read(path: &Path, limit: usize) -> Result<Vec<u8>> {
    read_checked(path, limit, true)
}

/// A fixed status file written by the separate WordPress service account.
pub(crate) fn read_bridge_status(dir: &Path) -> Result<Vec<u8>> {
    read_checked(&dir.join("status.json"), 2048, false)
}

fn read_checked(path: &Path, limit: usize, owned: bool) -> Result<Vec<u8>> {
    let before = fs::symlink_metadata(path)?;
    check_entry(&before, false, owned)?;
    ensure!(before.len() <= limit as u64, FileLimit);
    let mut opts = OpenOptions::new();
    opts.read(true);
    #[cfg(unix)]
    {
        use rustix::fs::OFlags;
        use std::os::unix::fs::OpenOptionsExt;
        opts.custom_flags((OFlags::NOFOLLOW | OFlags::NONBLOCK).bits() as _);
    }
    #[cfg(windows)]
    {
        use std::os::windows::fs::OpenOptionsExt;
        const FILE_FLAG_OPEN_REPARSE_POINT: u32 = 0x0020_0000;
        opts.custom_flags(FILE_FLAG_OPEN_REPARSE_POINT);
    }
    let file = opts.open(path)?;
    let meta = file.metadata()?;
    check_entry(&meta, false, owned)?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        ensure!(
            before.ino() == meta.ino() && before.dev() == meta.dev(),
            BadPath
        );
    }
    #[cfg(windows)]
    ensure!(
        winapi_util::file::information(&file)?.number_of_links() == 1,
        BadPath
    );
    ensure!(meta.len() == before.len(), BadPath);
    let len = usize::try_from(meta.len())?;
    let mut data = Vec::with_capacity(len + 1);
    file.take(meta.len() + 1).read_to_end(&mut data)?;
    ensure!(data.len() == len, BadPath);
    Ok(data)
}

pub(crate) fn sync_dir(path: &Path) -> Result<()> {
    #[cfg(unix)]
    File::open(path)?.sync_all()?;
    #[cfg(not(unix))]
    let _ = path;
    Ok(())
}

/// A durable sibling file is renamed only after the entire write succeeds.
pub(crate) fn atomic(path: &Path, data: &[u8], replace: bool) -> Result<()> {
    let dir = path.parent().context("destino sem diretório")?;
    check_dir(dir)?;
    let mut f = Builder::new().prefix(".oceano-write-").tempfile_in(dir)?;
    f.write_all(data)?;
    f.as_file().sync_all()?;
    if replace {
        f.persist(path)?;
    } else {
        f.persist_noclobber(path)?;
    }
    sync_dir(dir)
}

/// This lock is compatible with the original CLI. Never clear a pre-existing lock.
pub(crate) struct Writer {
    path: PathBuf,
    handle: Option<File>,
}

impl Writer {
    pub(crate) fn acquire(root: &Path) -> Result<Self> {
        check_dir(root)?;
        let path = root.join("writer.lock");
        let mut opts = OpenOptions::new();
        opts.write(true).create_new(true);
        #[cfg(unix)]
        {
            use std::os::unix::fs::OpenOptionsExt;
            opts.mode(0o600);
        }
        let handle = match opts.open(&path) {
            Ok(file) => file,
            Err(e) if e.kind() == ErrorKind::AlreadyExists => {
                return Err(crate::Problem::Busy.into());
            }
            Err(e) => return Err(e.into()),
        };
        Ok(Self {
            path,
            handle: Some(handle),
        })
    }
}

impl Drop for Writer {
    fn drop(&mut self) {
        drop(self.handle.take());
        if let Err(e) = fs::remove_file(&self.path) {
            eprintln!("Não foi possível liberar writer.lock: {e}");
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_explicit_public_paths() {
        for name in [
            "a.png",
            "assets/script.js",
            "galeria/olá.html",
            "字/样本.txt",
        ] {
            assert!(mime(name).is_ok(), "{name}");
        }
        for name in [
            "",
            "a",
            ".env",
            "../app.html",
            "a//b.html",
            "/b.html",
            r"a\b.png",
            "dir./a.css",
            "nul.html",
            "x/NUL .css",
            "con.js",
            "x/com¹.jpg",
            "AUX.svg",
            "node_modules/x.js",
            "NODE_MODULES/a.js",
            "privado.key",
            "a.HTML",
            "foo:bar.html",
            "a.json/b/\u{0}.png",
            "秘密/.git/a.txt",
            "a/b.swift",
            "a/xx.png ",
        ] {
            assert!(mime(name).is_err(), "{name}");
        }
    }

    #[test]
    fn lock_is_exclusive_and_released_on_drop() {
        let work = tempfile::tempdir().unwrap();
        let lock = Writer::acquire(work.path()).unwrap();
        assert!(Writer::acquire(work.path()).is_err());
        drop(lock);
        assert!(!work.path().join("writer.lock").exists());
    }
}
