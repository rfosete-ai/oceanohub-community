//! The on-disk JSON format is shared with Community 0.4.0. Never migrate by rewriting a site.
use crate::{
    Problem::{self, *},
    files::{self, MAX_BYTES, MAX_FILES, MAX_RELEASES, Writer},
};
use anyhow::{Context, Result, ensure};
use base64::{Engine as _, engine::general_purpose::STANDARD};
use chrono::{DateTime, SecondsFormat, Utc};
use serde::{Deserialize, Serialize, de::DeserializeOwned};
use sha2::{Digest, Sha256};
use std::{
    collections::HashSet,
    fmt, fs,
    path::{Path, PathBuf},
};
use subtle::ConstantTimeEq;

const MAX_METADATA: usize = 6 * 1024 * 1024;
const EXAMPLE: &[u8] = include_bytes!("../example/index.html");

#[derive(Debug, Clone, Eq, PartialEq, Serialize, Deserialize)]
#[serde(try_from = "String")]
pub(crate) struct Id(String);

impl TryFrom<String> for Id {
    type Error = Problem;
    fn try_from(value: String) -> Result<Self, Self::Error> {
        // IDs are always stored under release-ID, never as bare path components.
        if value.len() > 64
            || !value
                .as_bytes()
                .first()
                .is_some_and(u8::is_ascii_alphanumeric)
            || !value
                .bytes()
                .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'-' | b'_'))
        {
            return Err(BadId);
        }
        Ok(Self(value))
    }
}

impl fmt::Display for Id {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(&self.0)
    }
}

#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Entry {
    path: String,
    sha256: String,
    size_bytes: usize,
}

#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Release {
    release_id: Id,
    created_at: String,
    manifest: Vec<Entry>,
    uploaded: Vec<String>,
}

#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Pointer {
    release_id: Id,
    directory: String,
    activated_at: String,
}

#[derive(Serialize, Deserialize)]
struct Journal {
    previous: Option<Pointer>,
}

pub(crate) struct Summary {
    pub(crate) id: Id,
    pub(crate) created_at: String,
    pub(crate) active: bool,
    pub(crate) total: usize,
}
impl Summary {
    pub(crate) fn status(&self) -> &'static str {
        if self.active { "active" } else { "staged" }
    }
    pub(crate) fn stamp(&self) -> String {
        self.created_at
            .chars()
            .take(16)
            .collect::<String>()
            .replace('T', " ")
    }
}

#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub(crate) struct Upload {
    path: String,
    content_base64: String,
}

fn now() -> String {
    Utc::now().to_rfc3339_opts(SecondsFormat::Millis, true)
}
fn digest(bytes: &[u8]) -> String {
    format!("{:x}", Sha256::digest(bytes))
}
fn json<T: DeserializeOwned>(path: &Path, limit: usize) -> Result<T> {
    serde_json::from_slice(&files::read(path, limit)?).context("metadados locais inválidos")
}

fn validate_manifest(manifest: &[Entry]) -> Result<()> {
    ensure!(
        !manifest.is_empty() && manifest.len() <= MAX_FILES,
        FileLimit
    );
    let mut paths = HashSet::with_capacity(manifest.len());
    let mut size = 0usize;
    for file in manifest {
        files::mime(&file.path)?;
        ensure!(paths.insert(file.path.to_lowercase()), BadPath);
        ensure!(
            file.sha256.len() == 64
                && file
                    .sha256
                    .bytes()
                    .all(|b| b.is_ascii_hexdigit() && !b.is_ascii_uppercase()),
            BadPath
        );
        ensure!(file.size_bytes <= MAX_BYTES - size, FileLimit);
        size += file.size_bytes;
    }
    for path in &paths {
        for (idx, _) in path.match_indices('/') {
            ensure!(!paths.contains(&path[..idx]), BadPath);
        }
    }
    ensure!(
        manifest.iter().any(|e| e.path == "index.html"),
        MissingIndex
    );
    Ok(())
}

fn verified_bytes(folder: &Path, entry: &Entry) -> Result<Vec<u8>> {
    let mut path = folder.join("files");
    files::check_dir(&path)?;
    if let Some((parents, _)) = entry.path.rsplit_once('/') {
        for part in parents.split('/') {
            path.push(part);
            files::check_dir(&path)?;
        }
    }
    let name = entry
        .path
        .rsplit('/')
        .next()
        .context("nome de arquivo ausente")?;
    let data = files::read(&path.join(name), entry.size_bytes)?;
    ensure!(
        data.len() == entry.size_bytes && digest(&data) == entry.sha256,
        "o arquivo mudou após a publicação"
    );
    Ok(data)
}

struct Batch {
    payload: Vec<(Entry, Vec<u8>)>,
    size: usize,
}
impl Batch {
    fn new() -> Self {
        Self {
            payload: Vec::new(),
            size: 0,
        }
    }
    fn push(&mut self, path: String, data: Vec<u8>) -> Result<()> {
        files::mime(&path)?;
        ensure!(
            self.payload.len() < MAX_FILES && data.len() <= MAX_BYTES - self.size,
            FileLimit
        );
        self.size += data.len();
        let entry = Entry {
            path,
            sha256: digest(&data),
            size_bytes: data.len(),
        };
        self.payload.push((entry, data));
        Ok(())
    }

    fn collect(&mut self, dir: &Path) -> Result<()> {
        // Use an explicit stack to handle deep folder trees on small workers.
        let mut pending = vec![(dir.to_owned(), String::new())];
        while let Some((folder, base)) = pending.pop() {
            files::check_dir(&folder)?;
            for item in fs::read_dir(&folder)? {
                let item = item?;
                let name = item.file_name().into_string().map_err(|_| BadPath)?;
                files::component(&name)?;
                let path = format!("{base}{name}");
                ensure!(path.encode_utf16().count() <= 1024, BadPath);
                let meta = fs::symlink_metadata(item.path())?;
                files::check_entry(&meta, meta.is_dir(), true)?;
                if meta.is_dir() {
                    ensure!(pending.len() < MAX_FILES, FileLimit);
                    pending.push((item.path(), format!("{path}/")));
                } else {
                    files::mime(&path)?;
                    ensure!(self.payload.len() < MAX_FILES, FileLimit);
                    self.push(path, files::read(&item.path(), MAX_BYTES - self.size)?)?;
                }
            }
        }
        Ok(())
    }
}

pub(crate) struct Store {
    pub(crate) root: PathBuf,
}

impl Store {
    pub(crate) fn open(dir: &Path, create: bool) -> Result<Self> {
        Ok(Self {
            root: files::directory(dir, create)
                .context("verifique a pasta de dados e as permissões")?,
        })
    }

    fn generate(&self) -> Result<()> {
        let mut key = [0u8; 32];
        getrandom::fill(&mut key).map_err(|_| anyhow::anyhow!("gerador aleatório indisponível"))?;
        // Same 64 lowercase hexadecimal characters as the previous release.
        files::atomic(&self.root.join("admin.key"), digest(&key).as_bytes(), false)
            .context("não foi possível criar admin.key sem substituir outro arquivo")
    }
    pub(crate) fn key(&self) -> Result<()> {
        let _writer = Writer::acquire(&self.root)?;
        self.generate()
    }

    fn read_key(&self) -> Result<Option<Vec<u8>>> {
        files::check_dir(&self.root)?;
        let file = self.root.join("admin.key");
        if !files::exists(&file)? {
            return Ok(None);
        }
        let key = files::read(&file, 128)?;
        ensure!(
            key.len() == 64
                && key
                    .iter()
                    .all(|b| b.is_ascii_hexdigit() && !b.is_ascii_uppercase()),
            "chave administrativa inválida"
        );
        Ok(Some(key))
    }
    pub(crate) fn matches_key(&self, value: &[u8]) -> Result<Option<bool>> {
        Ok(self
            .read_key()?
            .map(|expected| bool::from(expected.ct_eq(value))))
    }

    pub(crate) fn initialize(&self) -> Result<()> {
        let _writer = Writer::acquire(&self.root)?;
        if self.read_key()?.is_none() {
            self.generate()?;
        }
        if !files::exists(&self.root.join("active.json"))?
            && !files::exists(&self.root.join("activation.json"))?
            && self.release_names()?.is_empty()
        {
            let mut batch = Batch::new();
            batch.push("index.html".to_owned(), EXAMPLE.to_vec())?;
            self.stage(&Id::try_from("inicio".to_owned())?, batch)?;
        }
        Ok(())
    }

    fn release_names(&self) -> Result<Vec<Id>> {
        files::check_dir(&self.root)?;
        let mut names = Vec::new();
        for entry in fs::read_dir(&self.root)? {
            let name = entry?.file_name();
            if let Some(id) = name.to_str().and_then(|s| s.strip_prefix("release-")) {
                ensure!(names.len() < MAX_RELEASES, MaxReleases);
                names.push(Id::try_from(id.to_owned())?);
            }
        }
        Ok(names)
    }

    fn folder(&self, id: &Id) -> PathBuf {
        self.root.join(format!("release-{id}"))
    }
    fn record(&self, id: &Id) -> Result<Release> {
        let folder = self.folder(id);
        files::check_dir(&folder)?;
        let record: Release = json(&folder.join("release.json"), MAX_METADATA)?;
        ensure!(
            record.release_id == *id,
            "identificador do manifesto divergente"
        );
        DateTime::parse_from_rfc3339(&record.created_at).context("data inválida no manifesto")?;
        validate_manifest(&record.manifest)?;
        let uploaded: HashSet<&String> = record.uploaded.iter().collect();
        ensure!(
            record.uploaded.len() == record.manifest.len()
                && record.manifest.iter().all(|e| uploaded.contains(&e.path)),
            "versão incompleta"
        );
        Ok(record)
    }

    fn pointer(&self) -> Result<Option<Pointer>> {
        files::check_dir(&self.root)?;
        let file = self.root.join("active.json");
        if !files::exists(&file)? {
            return Ok(None);
        }
        let ptr: Pointer = json(&file, 4096)?;
        ensure!(
            ptr.directory == format!("release-{}/files", ptr.release_id),
            "ponteiro de versão inconsistente"
        );
        Ok(Some(ptr))
    }
    pub(crate) fn history(&self) -> Result<Vec<Summary>> {
        let active = self.pointer()?;
        let mut list = Vec::new();
        for id in self.release_names()? {
            let row = self.record(&id)?;
            list.push(Summary {
                active: active.as_ref().is_some_and(|p| p.release_id == id),
                id,
                created_at: row.created_at,
                total: row.manifest.len(),
            });
        }
        list.sort_by(|a, b| {
            b.created_at
                .cmp(&a.created_at)
                .then_with(|| a.id.0.cmp(&b.id.0))
        });
        Ok(list)
    }

    fn verify_release(&self, id: &Id) -> Result<()> {
        let row = self.record(id)?;
        let folder = self.folder(id);
        for entry in row.manifest {
            verified_bytes(&folder, &entry)?;
        }
        Ok(())
    }
    /// Used on upgrade, before the old executable is discarded. Does not write to the state.
    pub(crate) fn check(&self) -> Result<()> {
        ensure!(!files::exists(&self.root.join("writer.lock"))?, Busy);
        ensure!(
            !files::exists(&self.root.join("activation.json"))?,
            "ativação pendente. Confira a versão e execute activate antes de atualizar"
        );
        ensure!(self.read_key()?.is_some(), "admin.key ausente");
        let active = self.pointer()?.context("nenhum site ativo")?;
        let names = self.release_names()?;
        ensure!(
            names.contains(&active.release_id),
            "a versão ativa não existe"
        );
        for id in names {
            self.verify_release(&id)?;
        }
        Ok(())
    }

    pub(crate) fn serve_file(&self, name: &str) -> Result<(&'static str, Vec<u8>)> {
        let mime = files::mime(name)?;
        let id = self.pointer()?.context("nenhum site ativo")?.release_id;
        let row = self.record(&id)?;
        let entry = row
            .manifest
            .iter()
            .find(|e| e.path == name)
            .context("arquivo indisponível")?;
        Ok((mime, verified_bytes(&self.folder(&id), entry)?))
    }

    fn draft_version(&self) -> Result<String> {
        Ok(digest(&serde_json::to_vec(&self.pointer()?)?))
    }

    /// Only authenticated operators can open a draft. The browser receives only
    /// verified files of the active public release, never a directory listing.
    pub(crate) fn draft(&self) -> Result<Vec<u8>> {
        #[derive(Serialize)]
        struct Draft {
            id: Option<Id>,
            base: String,
            files: Vec<Upload>,
            example: bool,
        }
        let _writer = Writer::acquire(&self.root)?;
        let base = self.draft_version()?;
        let id = self.pointer()?.map(|current| current.release_id);
        let mut files = Vec::new();
        let mut example = false;
        if let Some(id) = &id {
            let folder = self.folder(id);
            for entry in self.record(id)?.manifest {
                let data = verified_bytes(&folder, &entry)?;
                example |= entry.path == "index.html" && data == EXAMPLE;
                files.push(Upload {
                    path: entry.path,
                    content_base64: STANDARD.encode(data),
                });
            }
        }
        Ok(serde_json::to_vec(&Draft {
            id,
            base,
            files,
            example,
        })?)
    }

    pub(crate) fn upload(&self, id: &Id, items: Vec<Upload>, base: Option<&str>) -> Result<()> {
        ensure!(!items.is_empty() && items.len() <= MAX_FILES, FileLimit);
        let _writer = Writer::acquire(&self.root)?;
        if let Some(base) = base {
            ensure!(base == self.draft_version()?, Stale);
        }
        let mut batch = Batch::new();
        for item in items {
            ensure!(
                item.content_base64.len() <= (MAX_BYTES - batch.size).div_ceil(3) * 4,
                FileLimit
            );
            let bytes = STANDARD
                .decode(&item.content_base64)
                .context("conteúdo Base64 inválido")?;
            batch.push(item.path, bytes)?;
        }
        self.stage(id, batch)
    }

    pub(crate) fn publish(&self, id: &Id, source: &Path) -> Result<()> {
        let dir = files::directory(source, false)?;
        ensure!(
            !dir.starts_with(&self.root) && !self.root.starts_with(&dir),
            "separe a origem e a pasta de dados"
        );
        let _writer = Writer::acquire(&self.root)?;
        let mut batch = Batch::new();
        batch.collect(&dir)?;
        self.stage(id, batch)
    }

    fn stage(&self, id: &Id, batch: Batch) -> Result<()> {
        let names = self.release_names()?;
        ensure!(names.len() < MAX_RELEASES, MaxReleases);
        ensure!(
            !names.iter().any(|n| n.0.eq_ignore_ascii_case(&id.0)),
            Duplicate
        );
        let (manifest, contents): (Vec<_>, Vec<_>) = batch.payload.into_iter().unzip();
        validate_manifest(&manifest)?;
        let mut builder = tempfile::Builder::new();
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            builder.permissions(fs::Permissions::from_mode(0o700));
        }
        let dir = builder.prefix(".stage-").tempdir_in(&self.root)?;
        let folder = dir.path().join("files");
        files::private_dir(&folder)?;
        let mut uploaded = Vec::with_capacity(manifest.len());
        for (file, bytes) in manifest.iter().zip(contents) {
            let mut target = folder.clone();
            let mut parts = file.path.split('/').peekable();
            while let Some(part) = parts.next() {
                target.push(part);
                if parts.peek().is_none() {
                    break;
                }
                if files::exists(&target)? {
                    files::check_dir(&target)?;
                } else {
                    files::private_dir(&target)?;
                }
            }
            files::atomic(&target, &bytes, false)?;
            uploaded.push(file.path.clone());
        }
        let record = Release {
            release_id: id.clone(),
            created_at: now(),
            manifest,
            uploaded,
        };
        let metadata = serde_json::to_vec(&record)?;
        ensure!(metadata.len() <= MAX_METADATA, FileLimit);
        files::atomic(&dir.path().join("release.json"), &metadata, false)?;
        fs::rename(dir.path(), self.folder(id))?;
        let _moved = dir.keep();
        files::sync_dir(&self.root)?;
        self.switch(id)
    }

    fn restore(&self, previous: Option<&Pointer>) -> Result<()> {
        let active = self.root.join("active.json");
        if let Some(prev) = previous {
            ensure!(
                prev.directory == format!("release-{}/files", prev.release_id),
                BadPath
            );
            self.verify_release(&prev.release_id)?;
            files::atomic(&active, &serde_json::to_vec(prev)?, true)?;
        } else if files::exists(&active)? {
            files::check_entry(&fs::symlink_metadata(&active)?, false, true)?;
            fs::remove_file(&active)?;
        }
        fs::remove_file(self.root.join("activation.json"))?;
        files::sync_dir(&self.root)
    }

    fn switch(&self, id: &Id) -> Result<()> {
        let journal = self.root.join("activation.json");
        if files::exists(&journal)? {
            let pending: serde_json::Value = json(&journal, 8192)?;
            ensure!(
                pending.get("previous").is_some(),
                "diário de ativação inválido"
            );
            let pending: Journal = serde_json::from_value(pending)?;
            self.restore(pending.previous.as_ref())?;
        }
        self.verify_release(id)?;
        let previous = self.pointer()?;
        if previous.as_ref().is_some_and(|p| p.release_id == *id) {
            return Ok(());
        }
        let next = Pointer {
            release_id: id.clone(),
            directory: format!("release-{id}/files"),
            activated_at: now(),
        };
        let state = Journal { previous };
        files::atomic(&journal, &serde_json::to_vec(&state)?, false)?;
        if let Err(e) = files::atomic(
            &self.root.join("active.json"),
            &serde_json::to_vec(&next)?,
            true,
        ) {
            self.restore(state.previous.as_ref())?;
            return Err(e.context(Rollback));
        }
        fs::remove_file(journal)?;
        files::sync_dir(&self.root)
    }

    pub(crate) fn activate(&self, id: &Id) -> Result<()> {
        let _writer = Writer::acquire(&self.root)?;
        self.switch(id)
    }

    pub(crate) fn remove(&self, id: &Id) -> Result<()> {
        let _writer = Writer::acquire(&self.root)?;
        ensure!(!files::exists(&self.root.join("activation.json"))?, Busy);
        let active = self
            .pointer()?
            .context("verifique o site ativo antes de remover versões")?;
        ensure!(
            !active.release_id.0.eq_ignore_ascii_case(&id.0),
            "não é possível remover a versão ativa"
        );
        self.record(id)?;
        let folder = self.folder(id);
        files::check_dir(&folder)?;
        fs::remove_dir_all(folder)?;
        files::sync_dir(&self.root)
    }
}
