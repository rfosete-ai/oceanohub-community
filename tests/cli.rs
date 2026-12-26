//! End-to-end behavior of the binary and its portable state format.
use serde_json::{Value, json};
use std::{
    fs,
    path::PathBuf,
    process::{Command, Output},
};

struct Fixture {
    _temp: tempfile::TempDir,
    data: PathBuf,
    site: PathBuf,
}

impl Fixture {
    fn new() -> Self {
        let temp = tempfile::tempdir().unwrap();
        let root = temp.path().canonicalize().unwrap();
        let site = root.join("web");
        fs::create_dir(&site).unwrap();
        fs::write(site.join("index.html"), "primeira").unwrap();
        Self {
            _temp: temp,
            data: root.join("data"),
            site,
        }
    }
    fn call(&self, cmd: &[&str], success: bool) -> Output {
        let result = Command::new(env!("CARGO_BIN_EXE_oceanohub"))
            .env("OCEANO_HOME", &self.data)
            .current_dir(self.data.parent().unwrap())
            .args(cmd)
            .output()
            .unwrap();
        assert_eq!(result.status.success(), success, "{cmd:?} {result:?}");
        result
    }
    fn run(&self, cmd: &[&str]) -> String {
        String::from_utf8(self.call(cmd, true).stdout).unwrap()
    }
    fn active(&self) -> Value {
        serde_json::from_slice(&fs::read(self.data.join("active.json")).unwrap()).unwrap()
    }
    fn key(&self) -> Vec<u8> {
        fs::read(self.data.join("admin.key")).unwrap()
    }
}

#[test]
fn a_release_is_immutable_and_init_preserves_the_key() {
    let f = Fixture::new();
    assert!(f.run(&["--version"]).contains(env!("CARGO_PKG_VERSION")));
    assert!(!f.data.exists());
    f.run(&["init"]);
    let key = f.key();
    assert_eq!(key.len(), 64);
    f.call(&["key"], false);
    fs::create_dir(f.site.join("assets")).unwrap();
    fs::write(f.site.join("assets/olá.txt"), "olá").unwrap();
    f.run(&["publish", "site-1", "web"]);
    let pointer = f.active();
    assert_eq!(pointer["directory"], "release-site-1/files");
    fs::write(f.site.join("index.html"), "segunda").unwrap();
    f.call(&["publish", "site-1", "web"], false);
    f.call(&["publish", "SITE-1", "web"], false);
    f.run(&["init"]);
    assert_eq!(f.key(), key);
    assert_eq!(f.active(), pointer);
    let manifest: Value =
        serde_json::from_slice(&fs::read(f.data.join("release-site-1/release.json")).unwrap())
            .unwrap();
    assert_eq!(manifest["uploaded"].as_array().unwrap().len(), 2);
    assert_eq!(manifest["releaseId"], "site-1");
    let text = manifest["manifest"]
        .as_array()
        .unwrap()
        .iter()
        .find(|item| item["path"] == "assets/olá.txt")
        .unwrap();
    assert_eq!(text["sizeBytes"], 4);
    assert_eq!(text["sha256"].as_str().unwrap().len(), 64);
    f.call(&["remove", "site-1"], false);
    f.run(&["activate", "inicio"]);
    f.run(&["remove", "site-1"]);
    assert_eq!(f.run(&["list"]).lines().count(), 1);
    // Old installations may have such IDs. Only the complete, prefixed directory is used.
    f.run(&["publish", "node_modules", "web"]);
    f.run(&["check"]);
}

#[test]
fn interrupted_writers_and_invalid_sources_keep_the_previous_site() {
    let f = Fixture::new();
    f.run(&["init"]);
    let active = f.active();
    let lock = f.data.join("writer.lock");
    fs::write(&lock, b"pending").unwrap();
    for args in [
        &["publish", "v1", "web"][..],
        &["activate", "inicio"],
        &["check"],
        &["remove", "inicio"],
    ] {
        f.call(args, false);
        assert_eq!(fs::read(&lock).unwrap(), b"pending");
    }
    fs::remove_file(lock).unwrap();
    for name in [".env", "settings.toml", "admin.key", "unsafe.exe"] {
        fs::write(f.site.join(name), b"private").unwrap();
        f.call(&["publish", "x", "web"], false);
        fs::remove_file(f.site.join(name)).unwrap();
    }
    for name in [
        "../other",
        "-site",
        "example.org",
        "con:",
        "a/b",
        "",
        &"a".repeat(65),
    ] {
        f.call(&["publish", name, "web"], false);
    }
    f.call(&["publish", "x", "."], false);
    f.call(&["publish", "x", "data"], false);
    let large = f.site.join("large.png");
    fs::File::create(&large)
        .unwrap()
        .set_len(8 * 1024 * 1024)
        .unwrap();
    f.call(&["publish", "x", "web"], false);
    fs::remove_file(large).unwrap();
    fs::remove_file(f.site.join("index.html")).unwrap();
    f.call(&["publish", "x", "web"], false);
    assert_eq!(f.active(), active);
    assert_eq!(f.run(&["list"]).lines().count(), 1);
    assert!(!f.data.join("writer.lock").exists());
    assert!(!f.data.join("release-x").exists());
}

#[test]
fn activation_recovers_an_interrupted_switch_and_rejects_changed_bytes() {
    let f = Fixture::new();
    f.run(&["init"]);
    let previous = f.active();
    f.run(&["publish", "v2", "web"]);
    let journal = f.data.join("activation.json");
    fs::write(
        &journal,
        serde_json::to_vec(&json!({"previous":previous})).unwrap(),
    )
    .unwrap();
    f.call(&["check"], false);
    f.call(&["remove", "inicio"], false);
    f.run(&["activate", "inicio"]);
    assert!(!journal.exists());
    assert_eq!(f.active(), previous);
    fs::write(f.data.join("release-v2/files/index.html"), "mudanças").unwrap();
    f.call(&["activate", "v2"], false);
    f.call(&["check"], false);
    assert_eq!(f.active(), previous);
    f.run(&["remove", "v2"]);
    f.run(&["check"]);
}

#[test]
fn manifest_and_pointer_checks_are_read_only() {
    let f = Fixture::new();
    f.run(&["init"]);
    let pointer = f.data.join("active.json");
    let manifest = f.data.join("release-inicio/release.json");
    for (path, key, value) in [
        (&pointer, "releaseId", json!("../outside")),
        (&pointer, "directory", json!("../outside")),
        (&manifest, "uploaded", json!([])),
        (&manifest, "releaseId", json!("different")),
        (&manifest, "createdAt", json!("yesterday")),
    ] {
        let original = fs::read(path).unwrap();
        let mut modified: Value = serde_json::from_slice(&original).unwrap();
        modified[key] = value;
        let modified = serde_json::to_vec(&modified).unwrap();
        fs::write(path, &modified).unwrap();
        f.call(&["check"], false);
        assert_eq!(fs::read(path).unwrap(), modified);
        fs::write(path, original).unwrap();
    }
    f.run(&["check"]);
}

#[test]
fn an_outside_hard_link_is_not_a_site_file() {
    let f = Fixture::new();
    f.run(&["init"]);
    let name = f.site.join("private.txt");
    fs::hard_link(f.data.join("admin.key"), &name).unwrap();
    f.call(&["publish", "bad", "web"], false);
    fs::remove_file(name).unwrap();
    f.run(&["check"]);
}

#[cfg(unix)]
#[test]
fn symbolic_links_and_group_writable_files_are_rejected() {
    use std::os::unix::fs::{PermissionsExt, symlink};
    let f = Fixture::new();
    f.run(&["init"]);
    let link = f.site.join("look.txt");
    symlink(f.data.join("admin.key"), &link).unwrap();
    f.call(&["publish", "bad", "web"], false);
    fs::remove_file(link).unwrap();
    symlink(&f.site, f.data.parent().unwrap().join("linked")).unwrap();
    f.call(&["publish", "bad", "linked"], false);
    fs::set_permissions(f.site.join("index.html"), fs::Permissions::from_mode(0o666)).unwrap();
    f.call(&["publish", "bad", "web"], false);
    assert_eq!(mode(&f.data), 0o700);
    assert_eq!(mode(&f.data.join("admin.key")), 0o600);
    assert_eq!(mode(&f.data.join("release-inicio")), 0o700);
    fn mode(p: &std::path::Path) -> u32 {
        fs::metadata(p).unwrap().permissions().mode() & 0o777
    }
}

#[test]
fn twenty_four_releases_are_a_recoverable_limit() {
    let f = Fixture::new();
    f.run(&["init"]);
    for i in 1..24 {
        f.run(&["publish", &format!("v{i}"), "web"]);
    }
    f.call(&["publish", "v24", "web"], false);
    assert_eq!(f.active()["releaseId"], "v23");
    f.run(&["remove", "v1"]);
    f.run(&["publish", "v24", "web"]);
    assert_eq!(f.run(&["list"]).lines().count(), 24);
    f.run(&["check"]);
}
