//! Refresh only the counters shown by the private panel.
use serde::Serialize;
use std::{
    env::consts::{ARCH, OS},
    path::Path,
    time::{Duration, Instant},
};
use sysinfo::{Pid, ProcessRefreshKind, ProcessesToUpdate, System};

pub(crate) struct Metrics {
    system: System,
    start: Instant,
    last: Instant,
    cached: Option<Snapshot>,
}

#[derive(Serialize, Clone, Copy)]
pub(crate) struct Snapshot {
    cpu: Option<u8>,
    ram: u64,
    memory: u64,
    disk: u64,
    capacity: u64,
    rss: u64,
    uptime: u64,
    arch: &'static str,
    os: &'static str,
    runtime: &'static str,
    version: &'static str,
}

impl Metrics {
    pub(crate) fn new() -> Self {
        let mut system = System::new();
        system.refresh_cpu_usage();
        let start = Instant::now();
        Self {
            system,
            start,
            last: start,
            cached: None,
        }
    }

    pub(crate) fn sample(&mut self, root: &Path) -> std::io::Result<Snapshot> {
        if self.last.elapsed() < Duration::from_millis(900)
            && let Some(snapshot) = self.cached
        {
            return Ok(snapshot);
        }
        let cpu = if self.last.elapsed() >= Duration::from_millis(900) {
            self.system.refresh_cpu_usage();
            Some(self.system.global_cpu_usage().round().clamp(0., 100.) as u8)
        } else {
            None
        };
        self.system.refresh_memory();
        let pid = Pid::from_u32(std::process::id());
        self.system.refresh_processes_specifics(
            ProcessesToUpdate::Some(&[pid]),
            true,
            ProcessRefreshKind::nothing().with_memory(),
        );
        let disk = fs2::statvfs(root)?;
        let snapshot = Snapshot {
            cpu,
            ram: self.system.used_memory(),
            memory: self.system.total_memory(),
            disk: disk.total_space().saturating_sub(disk.free_space()),
            capacity: disk.total_space(),
            rss: self.system.process(pid).map_or(0, |p| p.memory()),
            uptime: self.start.elapsed().as_secs(),
            arch: ARCH,
            os: OS,
            runtime: "rust",
            version: env!("CARGO_PKG_VERSION"),
        };
        self.cached = Some(snapshot);
        self.last = Instant::now();
        Ok(snapshot)
    }
}
