# OceanoHub Community

Publish a small static site on a single VM. Upload a folder, check CPU, RAM and disk usage, and restore previous releases from a private dashboard. The interface is in Brazilian Portuguese.

**0.2.0 · experimental · MIT** · [Português](README.md) · [Cloud guide](docs/NUVEM.md)

![Server metrics and releases](docs/painel.png)

## Local demo

With Node.js 22.17+ or 24, run these commands from the project directory. No npm dependencies are required.

```sh
node --test
node hub.mjs key
node hub.mjs publish start example
node hub.mjs serve
```

Open the [dashboard](http://127.0.0.1:3420) and [site](http://127.0.0.1:8080). Choose **Nova publicação**, enter a new release ID, select a public folder containing index.html and supply the private key from .oceano/admin.key. Select **Ativar** to restore a previous release. Run only the serve command on subsequent starts.

## Ubuntu 24.04

Use a dedicated ARM64 or x64 Ubuntu VM with systemd. Check provider quotas, IP and traffic charges first. Extract a trusted release on the VM and run:

```sh
sudo python3 deploy/install.py --check
sudo python3 deploy/install.py
sudo cat /var/lib/oceanohub/admin.key
```

Keep the key private. Without outbound HTTPS, transfer the official Node 24 Linux archive for your architecture and append `--offline PATH --sha256 EXPECTED_HASH` to the installation command. On your computer, replace USER and HOST and keep the tunnel open.

```sh
ssh -N -L 3420:127.0.0.1:3420 -L 8080:127.0.0.1:8080 USER@HOST
```

Use the same local URLs as above. Keep both ports private. Only proxy the site on port 8080 through HTTPS. Read access to the admin interface is local and writes require the key. Use a trusted single-user host. Preserve /var/lib/oceanohub before upgrading and rerun the installer from the new release.

Each instance hosts one static site, up to 24 releases, 1,000 files and 8 MiB per release. Review every file before uploading. Never include secrets or customer data. External resources and inline scripts are blocked by default.

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [License](LICENSE)
