# OceanoHub Community

Publish a static website on a small VM. Upload a directory, inspect CPU, memory and disk usage, and restore a previous release from the private dashboard. The interface is in Brazilian Portuguese.

**0.3.0 · experimental · MIT** · [Português](README.md) · [Screenshots](docs/GALERIA.md) · [Cloud guide in Portuguese](docs/NUVEM.md) · [Test matrix](docs/TESTES.md)

![Server metrics and releases](docs/painel.png)

## Local demo

[Download the source ZIP](https://github.com/rfosete-ai/oceanohub-community/archive/refs/heads/main.zip) and extract it. With Node.js 22.17+ or 24, run the command below from the directory containing `hub.mjs`. No npm dependencies are required. Screenshots use sample data.

```sh
node hub.mjs demo
```

Open the [dashboard](http://127.0.0.1:3420) and [site](http://127.0.0.1:8080). Choose **Nova publicação**, enter a new release ID, select a public folder containing index.html and supply the private key from .oceano-demo/admin.key. Select **Ativar** to restore the previous release. Stop with Ctrl+C. Running the same command again preserves the demo.

For a separate instance, set OCEANO_HOME to a private absolute directory. Run `node hub.mjs key` once, then `node hub.mjs publish start example` and `node hub.mjs serve`. The demo uses its own directory regardless of OCEANO_HOME. Run only one instance on these ports at a time.

## HTTPS

With the demo running, Python 3.10+ and Caddy 2 on PATH, run `python3 deploy/local_https.py`. It starts a temporary loopback-only proxy, verifies the redirect, TLS certificate and content, then exits. Only the test client trusts this temporary certificate. For public hosting choose **Domínio e HTTPS → Domínio próprio** and copy the generated block into your Caddyfile after DNS setup. Forward only the site and keep the administration port private.

## Ubuntu 24.04

Use a dedicated ARM64 or x64 VM with systemd. Check provider quotas, IP and traffic charges first. For a connected VM, extract a trusted release and run the following commands.

```sh
sudo python3 deploy/install.py --check
sudo python3 deploy/install.py
python3 deploy/check.py
sudo cat /var/lib/oceanohub/admin.key
```

Keep the key private. For an offline VM, run `python3 deploy/prepare.py --arch arm64` for Oracle Ampere A1 or `python3 deploy/prepare.py --arch x64` for a Google e2-micro on a connected computer. Transfer the generated archive, compare the printed SHA-256, extract it on the VM and append `--bundled` to both installer commands.

On your computer, replace USER and HOST and keep the tunnel open.

```sh
ssh -N -L 3420:127.0.0.1:3420 -L 8080:127.0.0.1:8080 USER@HOST
```

Use the same local URLs as above. Keep both ports private. Read access to the dashboard is local and writes require the key. Preserve /var/lib/oceanohub before upgrading and rerun the installer from a new release directory. It checks the dashboard and the served site, then attempts to restore the previous program and systemd unit if the upgrade fails.

Each instance hosts one static site for one trusted operator, up to 24 releases, 1,000 files and 8 MiB per release. Review every file before uploading. Never include secrets or customer data. External resources and inline scripts are blocked by default.

Run `node --test` and `python3 tools/test_deploy.py` to check a source release. See [Contributing](CONTRIBUTING.md), [Security](SECURITY.md) and the [MIT license](LICENSE).
