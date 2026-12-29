<a href="https://oceanohub.com/"><img src="docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Lite

Build a simple page, run a WordPress blog or open a WooCommerce store. Use a private dashboard to edit your site, monitor the server and restore a previous static release.

**[Download the starter](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA-256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

1. **Try a site without a cloud account.** Open the HTML file, choose **Website**, **Blog** or **Store**, then **Try for free**. WordPress Playground opens a temporary session. Use sample data and export before closing or reloading.
2. **Create a page without coding.** Extract the Windows ZIP and double-click `oceanohub.exe`. In **[Files](docs/FILES.md#english)**, enter your title and text, add files and publish locally. Each saved release keeps the previous version available.
3. **Go online.** Follow the [WordPress and WooCommerce guide](docs/WORDPRESS.md#english) and [view screenshots](docs/GALERIA.md#wordpress). Use a dedicated Ubuntu 24.04 server with a separate hostname for WordPress. First-time setup requires SSH. Install, verify, pause, resume and back up from the panel. Stores start in coming-soon mode with payments off.

The software is free. Check costs for domains, public IPs, storage, traffic and additional services. Start planning with **1 GiB of RAM for a site or blog** or **2 GiB for a store**. The result below covers only the 0.6.0 static server.

### Static hosting test

> **OceanoHub ran on just 208 MiB of RAM**
>
> On a Debian 12 VM with no swap, version 0.6.0 handled 360 HTTP requests and completed six cycles of publishing a 1 MiB page and restoring the previous version. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Installation guide](docs/cloud/en.md) · [Português](README.pt-BR.md) · [Demo](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM planner](https://oceanohub.com/apps/oceanohub-community/planejador/)

<a id="readme-languages"></a>
<details>
<summary>🌐 Compare panels in 40 languages</summary>

[العربية](docs/readme/README.ar.md) · [বাংলা](docs/readme/README.bn.md) · [Català](docs/readme/README.ca.md) · [简体中文](docs/readme/README.zh-Hans.md) · [繁體中文](docs/readme/README.zh-Hant.md) · [Čeština](docs/readme/README.cs.md) · [Dansk](docs/readme/README.da.md) · [Nederlands](docs/readme/README.nl.md) · [English](README.md) · [Filipino](docs/readme/README.fil.md) · [Suomi](docs/readme/README.fi.md) · [Français](docs/readme/README.fr.md) · [Deutsch](docs/readme/README.de.md) · [Ελληνικά](docs/readme/README.el.md) · [ગુજરાતી](docs/readme/README.gu.md) · [עברית](docs/readme/README.he.md) · [हिन्दी](docs/readme/README.hi.md) · [Magyar](docs/readme/README.hu.md) · [Bahasa Indonesia](docs/readme/README.id.md) · [Italiano](docs/readme/README.it.md) · [日本語](docs/readme/README.ja.md) · [한국어](docs/readme/README.ko.md) · [Bahasa Melayu](docs/readme/README.ms.md) · [मराठी](docs/readme/README.mr.md) · [Norsk bokmål](docs/readme/README.nb.md) · [فارسی](docs/readme/README.fa.md) · [Polski](docs/readme/README.pl.md) · [Português (Brasil)](README.pt-BR.md) · [ਪੰਜਾਬੀ](docs/readme/README.pa.md) · [Română](docs/readme/README.ro.md) · [Русский](docs/readme/README.ru.md) · [Español](docs/readme/README.es.md) · [Kiswahili](docs/readme/README.sw.md) · [Svenska](docs/readme/README.sv.md) · [தமிழ்](docs/readme/README.ta.md) · [తెలుగు](docs/readme/README.te.md) · [ไทย](docs/readme/README.th.md) · [Türkçe](docs/readme/README.tr.md) · [Українська](docs/readme/README.uk.md) · [اردو](docs/readme/README.ur.md) · [Tiếng Việt](docs/readme/README.vi.md)

</details>

## Hosting panels compared

| Panel | License | Server RAM | Use case |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Free · [MIT](LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | One static site with rollback |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Paid | 2 GB (Ubuntu) | One account with email and databases |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Paid | 1 GB + 1 GB swap (Linux) | Up to 10 domains |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Free or Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Free | 1 GB (without SpamAssassin or ClamAV) | DNS, email and backups |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Free | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Free when self-hosted | 2 GB (recommended) | Git deployments and containers |

208 MiB was the least RAM with which our VM passed the test. Production workloads may need more. The other figures come from the vendors’ requirements or recommendations. [Test method and sources](docs/COMPARE.md)

## About the Community edition

The free, open-source Lite edition of [OceanoHub](https://oceanohub.com/) runs on a single server. The full edition remains proprietary and private. This repository is available under the [MIT license](LICENSE). [Contributions are welcome](CONTRIBUTING.md).

[Original OceanoHub](https://oceanohub.com/) · [Official Community page](https://oceanohub.com/apps/oceanohub-community/) · [Download ZIP](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip)

[Release 0.7.1](https://github.com/rfosete-ai/oceanohub-community/releases/tag/v0.7.1) · [MIT license](LICENSE) · [Screenshots](docs/GALERIA.md) · [Test matrix](docs/TESTES.md)

![OceanoHub Community dashboard preview](docs/cover.png)

[![CI](https://github.com/rfosete-ai/oceanohub-community/actions/workflows/test.yml/badge.svg)](https://github.com/rfosete-ai/oceanohub-community/actions/workflows/test.yml) ![Version](https://img.shields.io/badge/version-0.7.1-146674) ![License](https://img.shields.io/badge/license-MIT-146674) ![Downloads](https://img.shields.io/github/downloads/rfosete-ai/oceanohub-community/total)

**[Try the live demo](https://oceanohub.com/apps/oceanohub-community/demo/)** · [Compare tools and timings](docs/COMPARE.md) · [Discussions](https://github.com/rfosete-ai/oceanohub-community/discussions) · [Roadmap](ROADMAP.md)

Publish a sample release, switch back and reset. The demo uses simulated data in your browser. No account, cloud VM or uploads required.

![Simulated publication and rollback](docs/demo.gif)

## Quick install

Start with the [interactive guide](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html) for a new WordPress server. The following commands install the static dashboard and service on a Linux x64 or ARM64 machine. They require systemd, Bash, Python 3, curl, tar and sha256sum. Review the [script](deploy/bootstrap.sh) and [installation instructions](INSTALL.md#english) before granting root access. Preserve your data and key before updating. Cloud providers can charge for infrastructure and traffic.

```bash
(
  set -eu
  dir=$(mktemp -d /tmp/oceano-install.XXXXXXXX)
  trap 'rm -f -- "$dir/install.sh"; rmdir -- "$dir"' EXIT
  cd "$dir"
  curl -q -fsSL --proto '=https' --proto-redir '=https' -o install.sh https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/install.sh
  echo '36fb64f760abd32454fce74c574a53427166297ded7174966efe06f4be5f1e78  install.sh' | sha256sum -c -
  sudo bash install.sh
)
```

The installer checks the archive hash before extraction. Follow the [access guide](INSTALL.md#english) for a private tunnel. Never post access keys in tickets.

## Rust binaries · 0.7.1

[Oracle A1 · Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Google e2-micro · Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [SHA256SUMS](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS) · [Installation and upgrades](INSTALL.md#english)

The Rust executable includes the server, command-line tools, dashboard, translations and planner. Python runs the optional systemd installer and the local WordPress worker. Node.js is a development dependency for browser tooling.

## Choose your language

The starter, dashboard, planner and [cloud guides](docs/cloud/README.md) support **40 languages**. Simplified and Traditional Chinese have separate options. The first visit follows the browser’s preferred languages and falls back to English if none is supported.

Use **Language** to change languages without reloading, or **Automatic** to follow the browser again. The dashboard and the planner in its menu share your choice on the same origin. The official website and downloaded HTML have separate storage. If browser storage is unavailable, the choice applies to the current page.

## Choose one provider

The software is free. Check the provider's allowances for your account before creating resources. Welcome credits expire. Disks, public IPs and network traffic can lead to charges.

| Provider | Suggested starting point | Get started |
| --- | --- | --- |
| **Oracle Cloud** | Ampere A1, 1 OCPU, 2 GB of RAM and a 50 GB boot volume in your home region, subject to capacity | [Create an account](https://www.oracle.com/cloud/free/) · [Oracle guide](docs/cloud/en.md#oracle-cloud) |
| **Google Cloud** | One eligible e2-micro in the US with a 20 GB standard persistent disk, IAP and no external IPv4 | [Create an account](https://cloud.google.com/free) · [Google guide](docs/cloud/en.md#google-cloud) |

[Open the VM planner](https://oceanohub.com/apps/oceanohub-community/planejador/) or **[download the offline planner](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)** and open the HTML file in a browser. Compare projected account usage with the free allowances and export a JSON reference for manual setup. The planner never creates resources. For E2, start with Google Cloud. For Arm, Oracle A1 can scale to 2 OCPUs and 12 GB of RAM within the shared allowance. The storage allowance is 200 GB across boot and block volumes in the home region.

[Preview the planner](docs/planejador.png) · [Optional private VM settings for gcloud and OCI CLI](deploy/profiles/README.md)

The private presets do not expose an IP or provide a public route. A WordPress server also needs outbound connectivity for packages and updates. Check costs before enabling either. A Google e2-micro is below the suggested memory for a store.

**The VM hosts the site.** A private SSH tunnel lets you open the remote dashboard at `127.0.0.1:3420` on your computer. To reach visitors, [configure a public endpoint, DNS and HTTPS](docs/cloud/en.md#https). Keep both internal ports private.

![Server metrics and releases](docs/painel.png)

## Local demo

Extract the package for your platform into an empty folder. In PowerShell run `.\oceanohub.exe demo`. On Linux run `./bin/oceanohub demo`. To build from source with Rust 1.88 or later, use `cargo run --locked --release -- demo` from the directory containing `Cargo.toml`.

For these fixed-port commands open the [dashboard](http://127.0.0.1:3420) and [site](http://127.0.0.1:8080). Choose **New release**, enter a new release ID, select a public folder containing index.html and supply the private key from .oceano-demo/admin.key. Select **Activate** to restore the previous release. Stop with Ctrl+C. Running the same command again preserves the demo.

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

One trusted operator can manage a static site with up to 24 releases, 1,000 files and 8 MiB per release. Review every file before uploading. Never include secrets or customer data. External resources and inline scripts are blocked by default.

Run `cargo test --locked`, `cargo build --locked`, `node --test` and `python3 tools/test_deploy.py` to check a source release. See [Contributing](CONTRIBUTING.md), [Security](SECURITY.md) and the [MIT license](LICENSE).

## Credits

Community is an open-source edition of [OceanoHub](https://oceanohub.com/). The original product manages sites, APIs and servers. This [MIT-licensed edition](LICENSE) supports static publishing and optional WordPress on one server. [Visit the official project page](https://oceanohub.com/apps/oceanohub-community/).
