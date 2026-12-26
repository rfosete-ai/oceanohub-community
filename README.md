# OceanoHub Community · Lite

The free, open-source Lite edition of [OceanoHub](https://oceanohub.com/) runs on a single server. The full edition remains proprietary and private. This repository is available under the [MIT license](LICENSE). [Contributions are welcome](CONTRIBUTING.md).

[Original OceanoHub](https://oceanohub.com/) · [Official Community page](https://oceanohub.com/apps/oceanohub-community/) · [Plan a VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Download ZIP](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.6.0.zip)

**Host a static website on your own Oracle Cloud or Google Cloud VM.** Upload a folder, check CPU, RAM and disk usage, and restore an earlier release from a private dashboard. Use it for a portfolio, a documentation site or a small project page.

[English cloud guide](docs/cloud/en.md) · [Português](README.pt-BR.md) · [Español](docs/cloud/es.md) · [Français](docs/cloud/fr.md) · [简体中文](docs/cloud/zh-Hans.md) · [हिन्दी](docs/cloud/hi.md) · [العربية](docs/cloud/ar.md) · **[All 40 languages](docs/cloud/README.md)**

[0.6.0 preview](https://github.com/rfosete-ai/oceanohub-community/releases/tag/v0.6.0) · [MIT license](LICENSE) · [Screenshots](docs/GALERIA.md) · [Test matrix](docs/TESTES.md)

![OceanoHub Community dashboard preview](docs/cover.png)

[![CI](https://github.com/rfosete-ai/oceanohub-community/actions/workflows/test.yml/badge.svg)](https://github.com/rfosete-ai/oceanohub-community/actions/workflows/test.yml) ![Version](https://img.shields.io/badge/version-0.6.0--preview-146674) ![License](https://img.shields.io/badge/license-MIT-146674) ![Downloads](https://img.shields.io/github/downloads/rfosete-ai/oceanohub-community/total)

**[Try the live demo](https://oceanohub.com/apps/oceanohub-community/demo/)** · [Compare tools and timings](docs/COMPARE.md) · [Discussions](https://github.com/rfosete-ai/oceanohub-community/discussions) · [Roadmap](ROADMAP.md)

Publish a sample release, switch back and reset. The demo uses simulated data in your browser. No account, cloud VM or uploads required.

![Simulated publication and rollback](docs/demo.gif)

## Quick install

On an existing Linux x64 or ARM64 server with systemd, Bash, Python 3, curl, tar and sha256sum, review [the script](deploy/bootstrap.sh) and [installation requirements](INSTALL.md#english) first. This installs or updates the service as root. Save your data and key before updating. Cloud providers may charge for infrastructure and traffic.

```bash
curl -fsSL https://raw.githubusercontent.com/rfosete-ai/oceanohub-community/v0.6.0/deploy/bootstrap.sh | sudo bash
```

The installer checks the pinned archive hash before extraction. Follow [the guide](INSTALL.md#english) for private access and HTTPS. Never post your access key in a ticket.

## Rust binaries · 0.6.0

[Oracle A1 · Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/oceanohub-community-0.6.0-linux-arm64.tar.gz) · [Google e2-micro · Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/oceanohub-community-0.6.0-linux-x64.tar.gz) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/oceanohub-community-0.6.0-windows-x64.zip) · [SHA256SUMS](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/SHA256SUMS) · [Installation and upgrades](INSTALL.md#english)

The Rust executable includes the server, command-line tools, dashboard, translations and planner. Python is used for the optional systemd installer. Node.js is a development dependency for browser tooling.

## Choose your language

The dashboard, planner and [cloud guides](docs/cloud/README.md) support **40 languages**. Simplified and Traditional Chinese have separate options. The first visit follows the browser’s preferred languages and falls back to English if none is supported.

Use **Language** to change languages without reloading, or **Automatic** to follow the browser again. The dashboard and the planner in its menu share your choice on the same origin. The official website and downloaded HTML have separate storage. If browser storage is unavailable, the choice applies to the current page.

## Choose one provider

The software is free. Check the provider's allowances for your account before creating resources. Welcome credits expire. Disks, public IPs and network traffic can lead to charges.

| Provider | Suggested starting point | Get started |
| --- | --- | --- |
| **Oracle Cloud** | Ampere A1, 1 OCPU, 2 GB of RAM and a 50 GB boot volume in your home region, subject to capacity | [Create an account](https://www.oracle.com/cloud/free/) · [Oracle guide](docs/cloud/en.md#oracle-cloud) |
| **Google Cloud** | One eligible e2-micro in the US with a 20 GB standard persistent disk, IAP and no external IPv4 | [Create an account](https://cloud.google.com/free) · [Google guide](docs/cloud/en.md#google-cloud) |

[Open the VM planner](https://oceanohub.com/apps/oceanohub-community/planejador/) or **[download the offline planner](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/oceanohub-planner.html)** and open the HTML file in a browser. Compare projected account usage with the free allowances and export a JSON reference for manual setup. The planner never creates resources. For E2, start with Google Cloud. For Arm, Oracle A1 can scale to 2 OCPUs and 12 GB of RAM within the shared allowance. The storage allowance is 200 GB across boot and block volumes in the home region.

[Preview the planner](docs/planejador.png) · [Optional private VM settings for gcloud and OCI CLI](deploy/profiles/README.md)

**The VM hosts the site.** A private SSH tunnel lets you open the remote dashboard at `127.0.0.1:3420` on your computer. To reach visitors, [configure a public endpoint, DNS and HTTPS](docs/cloud/en.md#https). Keep both internal ports private.

![Server metrics and releases](docs/painel.png)

## Local demo

Extract the package for your platform into an empty folder. In PowerShell run `.\oceanohub.exe demo`. On Linux run `./bin/oceanohub demo`. To build from source with Rust 1.88 or later, use `cargo run --locked --release -- demo` from the directory containing `Cargo.toml`.

Open the [dashboard](http://127.0.0.1:3420) and [site](http://127.0.0.1:8080). Choose **New release**, enter a new release ID, select a public folder containing index.html and supply the private key from .oceano-demo/admin.key. Select **Activate** to restore the previous release. Stop with Ctrl+C. Running the same command again preserves the demo.

For a separate instance, set `OCEANO_HOME` to a private absolute path. On Linux run `./bin/oceanohub init` once, then `./bin/oceanohub serve`. To upgrade from 0.4.0, point to the existing data directory and run `check` before `serve`. The demo keeps separate data. Stop the demo with Ctrl+C to free both ports.

## HTTPS

With the demo running, Python 3.10+ and Caddy 2 on PATH, run `python3 deploy/local_https.py`. It starts a temporary loopback-only proxy, verifies the redirect, TLS certificate and content, then exits. Only the test client trusts this temporary certificate. For public hosting choose **Domain and HTTPS → Custom domain** and copy the generated block into your Caddyfile after DNS setup. Forward only the site and keep the administration port private.

## Ubuntu 24.04

Use a dedicated ARM64 or x64 VM with systemd. Check provider quotas, IP and traffic charges first. Verify the architecture-specific release tarball and its checksum, then run the following commands in the extracted directory.

```sh
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py &&
sudo cat /var/lib/oceanohub/admin.key
```

Keep the key private. For an offline VM, run `python3 deploy/prepare.py --arch arm64` for Oracle Ampere A1 or `python3 deploy/prepare.py --arch x64` for a Google e2-micro on a connected computer. Transfer the verified archive, compare the printed SHA-256, extract it on the VM and use the same commands above.

On your computer, replace USER and HOST and keep the tunnel open.

```sh
ssh -N -L 3420:127.0.0.1:3420 -L 8080:127.0.0.1:8080 USER@HOST
```

Use the same local URLs as above. Keep both ports private. Read access to the dashboard is local to the server and writes require the key. Preserve /var/lib/oceanohub before upgrading and rerun the installer from a new release directory. It checks the dashboard and the served site, then attempts to restore the previous program and systemd unit if the upgrade fails.

Each instance hosts one static site for one trusted operator, up to 24 releases, 1,000 files and 8 MiB per release. Review every file before uploading. Never include secrets or customer data. External resources and inline scripts are blocked by default.

Run `cargo test --locked`, `cargo build --locked`, `node --test` and `python3 tools/test_deploy.py` to check a source release. See [Contributing](CONTRIBUTING.md), [Security](SECURITY.md) and the [MIT license](LICENSE).

## Credits

Community is an open-source edition of [OceanoHub](https://oceanohub.com/). The original product manages sites, APIs and servers. This [MIT-licensed edition](LICENSE) focuses on publishing one static site on a single server. [Visit the official project page](https://oceanohub.com/apps/oceanohub-community/).
