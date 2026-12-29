# OceanoHub Community · English

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM planner](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Screenshots](../GALERIA.md) · [MIT](../../LICENSE) · [Offline planner](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · Download Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Install](../WORDPRESS.md) · [Files · SFTP](../FILES.md)

Website / Blog · 1 GiB · Store · 2 GiB. Prepare the VM once via SSH. Memory figures are estimates. Check costs before adding resources.

Open the HTML and choose **Try for free**. For hosting, read the [server guide](../WORDPRESS.md#english) before trying the static setup below. The wizard needs a reachable public domain and outbound access for packages. Private examples start without a public IP.

OceanoHub Community is the free, open-source Lite edition of [OceanoHub](https://oceanohub.com/). The full edition remains private. You can improve this Rust edition and [contribute changes](../../CONTRIBUTING.md).

## Host a static website on a small cloud VM

Choose one provider. The VM runs your site and keeps up to 24 releases for one operator. An SSH tunnel brings the private dashboard to your computer. Closing the tunnel leaves the service running.

> The MIT software is free. Trial credits expire. Check account-wide usage, disk, IP and traffic charges before creating resources. A budget alert alone does not stop spending.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

For E2, start here. Sign up, create a billing-enabled project and enable Compute Engine and IAP. Use one VM in us-central1, us-east1 or us-west1. Leave external IPv4, NAT and load balancing off. Allow SSH on TCP 22 from 35.235.240.0/20 only to this VM and grant the operator IAP tunnel and SSH permissions. An active billing account is required after the trial. The monthly allowance shares one VM’s hours across the account, 30 GB-months of standard storage and 1 GB of outbound data from North America to eligible destinations, excluding China and Australia.

[Free allowances · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

For Arm, sign up and select your home region. Choose an eligible Ubuntu image and add your public SSH key. For direct SSH, check the public IP cost and restrict TCP 22 to your IP. A1 allowances are shared across the account, up to 2 OCPUs and 12 GB of RAM for the month. The 200 GB allowance covers boot and block volumes combined.

Oracle's AMD E2 Micro can be restricted to a single availability domain. If A1 capacity is tight, leave the fault domain automatic, try a smaller size or another eligible availability domain, or wait. Pay As You Go (PAYG) may change limits and support. It cannot guarantee capacity and can incur charges.

[Free allowances · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Prepare on your computer

Extract the ZIP and open a terminal in the folder containing `Cargo.toml`. Run only your provider's commands, one at a time. On Windows use `py` if needed. Save the printed SHA-256. The bundle includes OceanoHub Lite (Rust).

[Download ZIP · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

Replace `PROJECT_ID`, `VM` and `ZONE` with your project ID, instance name and zone. For Oracle, replace `KEY` with the path to your private SSH key and `HOST` with the server IP.

**[Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install) · x86_64**

```sh
gcloud init
python3 deploy/prepare.py --arch x64
gcloud compute scp oceanohub-community-0.7.1-linux-x64.tar.gz VM:~/oh-community-0.7.1.tar.gz --project=PROJECT_ID --zone=ZONE --tunnel-through-iap
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap
```

**Oracle Cloud · aarch64**

```sh
python3 deploy/prepare.py --arch arm64
scp -i "KEY" oceanohub-community-0.7.1-linux-arm64.tar.gz ubuntu@HOST:~/oh-community-0.7.1.tar.gz
ssh -i "KEY" ubuntu@HOST
```

## 2. Install on the VM

In the SSH session, check the architecture and the uploaded file.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

Stop if the SHA-256 differs from the one on your computer. Otherwise install in a new directory and look for **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Open the private dashboard

On your computer, leave a second terminal running the matching tunnel. Keep ports 3420 and 8080 closed to the internet. The links below reach the VM through SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Open site](http://127.0.0.1:8080)

## 4. Publish and roll back

In a private SSH terminal, get the write key with `sudo cat /var/lib/oceanohub/admin.key`. In the dashboard, name a new release, select a public folder with `index.html` at the root and confirm with the key. Never upload credentials. Each release allows 1,000 files and 8 MiB. Activate `inicio` to return to the example.

| Português (Brasil) | English |
| --- | --- |
| Nova publicação | New release |
| Abrir site | Open site |
| Ativar | Activate |
| Domínio e HTTPS | Domain and HTTPS |
| Planejador de VM | VM planner |
| Idioma | Language |
| Automático | Automatic |

<a id="https"></a>

## 5. Serve visitors over HTTPS

A private VM needs a public route for visitors. Check network costs first. Point DNS to your public address, open only TCP 80 and 443 for the website, install Caddy and replace `site.example.org` with your domain in the Caddyfile. Keep the dashboard behind SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Before upgrades, save a private copy of `/var/lib/oceanohub`. When finished, review disks, reserved IPs and billing. Stopping a VM can leave billable resources.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
