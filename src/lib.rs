//! OceanoHub Community. The private dashboard and the public site share disk state only.
mod cli;
mod files;
mod metrics;
mod panel;
mod releases;
mod web;
mod wordpress;

use thiserror::Error;

/// Public error codes are translated by the browser. Never send raw I/O errors over HTTP.
#[derive(Debug, Error)]
pub(crate) enum Problem {
    #[error("identificador de versão inválido")]
    BadId,
    #[error("arquivo, caminho ou permissão incompatível")]
    BadPath,
    #[error("limite de 1.000 arquivos ou 8 MiB por versão")]
    FileLimit,
    #[error("falta index.html na raiz")]
    MissingIndex,
    #[error("a versão já existe")]
    Duplicate,
    #[error("limite de 24 versões atingido")]
    MaxReleases,
    #[error("há uma escrita em andamento ou um writer.lock pendente")]
    Busy,
    #[error("a versão publicada mudou desde a abertura dos arquivos")]
    Stale,
    #[error("a ativação falhou e o ponteiro anterior foi restaurado")]
    Rollback,
}

impl Problem {
    fn code(&self) -> &'static str {
        match self {
            Self::BadId => "badId",
            Self::BadPath => "badPath",
            Self::FileLimit => "fileLimit",
            Self::MissingIndex => "missingIndex",
            Self::Duplicate => "duplicate",
            Self::MaxReleases => "maxReleases",
            Self::Busy => "busy",
            Self::Stale => "stale",
            Self::Rollback => "rollback",
        }
    }
}

/// Run the CLI in the current working directory. Only the serve and demo modes open sockets.
pub fn run() -> anyhow::Result<()> {
    cli::run(std::env::args_os().skip(1).collect())
}
