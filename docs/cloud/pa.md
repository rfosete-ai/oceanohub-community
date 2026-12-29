# OceanoHub Community · ਪੰਜਾਬੀ

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM ਯੋਜਨਾਕਾਰ](https://oceanohub.com/apps/oceanohub-community/planejador/) · [ਸਕਰੀਨਸ਼ਾਟ](../GALERIA.md) · [MIT](../../LICENSE) · [ਆਫਲਾਈਨ ਯੋਜਨਾ ਸਾਧਨ](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · ਡਾਊਨਲੋਡ ਕਰੋ Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [ਇੰਸਟਾਲ ਕਰੋ](../WORDPRESS.md) · [ਫ਼ਾਈਲਾਂ · SFTP](../FILES.md)

ਵੈੱਬਸਾਈਟ / ਬਲੌਗ · 1 GiB · ਦੁਕਾਨ · 2 GiB. SSH ਰਾਹੀਂ ਇੱਕ ਵਾਰ VM ਤਿਆਰ ਕਰੋ। ਮੈਮੋਰੀ ਦਾ ਅੰਦਾਜ਼ਾ ਹੈ। ਸਰੋਤ ਵਧਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਖਰਚਾ ਵੇਖੋ।

OceanoHub Community, [OceanoHub](https://oceanohub.com/) ਦਾ ਮੁਫ਼ਤ ਤੇ ਓਪਨ ਸੋਰਸ Lite ਐਡੀਸ਼ਨ ਹੈ। ਪੂਰੇ ਸੰਸਕਰਣ ਦਾ ਕੋਡ ਨਿੱਜੀ ਰਹਿੰਦਾ ਹੈ। ਤੁਸੀਂ Rust ਵਿੱਚ ਲਿਖੇ ਇਸ ਐਡੀਸ਼ਨ ਨੂੰ ਸੁਧਾਰ ਕੇ [ਤਬਦੀਲੀਆਂ ਸੁਝਾ ਸਕਦੇ ਹੋ](../../CONTRIBUTING.md)।

## ਛੋਟੀ ਕਲਾਊਡ VM ਉੱਤੇ ਸਥਿਰ ਵੈੱਬਸਾਈਟ ਚਲਾਓ

ਇੱਕ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਚੁਣੋ। ਇੱਕ ਪ੍ਰਬੰਧਕ ਇੱਕ VM ਉੱਤੇ ਇੱਕ ਸਾਈਟ ਅਤੇ ਉਸ ਦੇ 24 ਸੰਸਕਰਣ ਰੱਖ ਸਕਦਾ ਹੈ। ਕੰਪਿਊਟਰ ਤੋਂ SSH ਸੁਰੰਗ ਰਾਹੀਂ ਨਿੱਜੀ ਪੈਨਲ ਖੋਲ੍ਹੋ। ਸੁਰੰਗ ਬੰਦ ਕਰਨ ਮਗਰੋਂ ਵੀ ਸੇਵਾ ਚੱਲਦੀ ਰਹਿੰਦੀ ਹੈ।

> MIT ਲਾਇਸੈਂਸ ਵਾਲਾ ਸਾਫਟਵੇਅਰ ਮੁਫ਼ਤ ਹੈ। ਅਜ਼ਮਾਇਸ਼ ਦੇ ਕ੍ਰੈਡਿਟਾਂ ਦੀ ਮਿਆਦ ਮੁੱਕ ਜਾਂਦੀ ਹੈ। ਪੂਰੇ ਖਾਤੇ ਦੀ ਵਰਤੋਂ ਅਤੇ ਡਿਸਕ, IP ਤੇ ਟ੍ਰੈਫਿਕ ਦੇ ਖ਼ਰਚੇ ਵੇਖੋ। ਸਿਰਫ਼ ਬਜਟ ਦੀ ਚਿਤਾਵਨੀ ਖ਼ਰਚ ਨਹੀਂ ਰੋਕਦੀ।

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2 ਲਈ Google ਚੁਣੋ। ਰਜਿਸਟਰ ਕਰਕੇ ਬਿਲਿੰਗ ਵਾਲਾ ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ ਅਤੇ Compute Engine ਤੇ IAP ਚਾਲੂ ਕਰੋ। us-central1, us-east1 ਜਾਂ us-west1 ਵਿੱਚ ਇੱਕ VM ਵਰਤੋ। ਬਾਹਰੀ IPv4, NAT ਅਤੇ ਲੋਡ ਬੈਲੈਂਸਰ ਨਾ ਵਰਤੋ। ਸਿਰਫ਼ 35.235.240.0/20 ਤੋਂ ਇਸ VM ਲਈ TCP 22 ਖੋਲ੍ਹੋ। ਪ੍ਰਬੰਧਕ ਨੂੰ IAP ਸੁਰੰਗ ਅਤੇ SSH ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ। ਅਜ਼ਮਾਇਸ਼ ਮਗਰੋਂ ਸਰਗਰਮ ਬਿਲਿੰਗ ਖਾਤਾ ਚਾਹੀਦਾ ਹੈ। ਸਾਂਝੀ ਮਹੀਨਾਵਾਰ ਹੱਦ ਵਿੱਚ ਇੱਕ VM ਦੇ ਘੰਟੇ, 30 GB-ਮਹੀਨੇ ਦੀ ਮਿਆਰੀ ਡਿਸਕ ਅਤੇ ਉੱਤਰੀ ਅਮਰੀਕਾ ਤੋਂ ਚੀਨ ਤੇ ਆਸਟ੍ਰੇਲੀਆ ਤੋਂ ਇਲਾਵਾ ਯੋਗ ਥਾਵਾਂ ਵੱਲ 1 GB ਡਾਟਾ ਸ਼ਾਮਲ ਹੈ।

[ਮੁਫ਼ਤ ਹੱਦਾਂ · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm ਲਈ Oracle ਵਿੱਚ ਖਾਤਾ ਬਣਾਓ। ਮੁੱਖ ਖੇਤਰ, ਯੋਗ Ubuntu ਇਮੇਜ ਅਤੇ ਆਪਣੀ ਜਨਤਕ SSH ਕੁੰਜੀ ਚੁਣੋ। ਸਿੱਧੇ SSH ਲਈ ਜਨਤਕ IP ਦਾ ਖ਼ਰਚਾ ਵੇਖੋ ਅਤੇ TCP 22 ਨੂੰ ਆਪਣੇ IP ਤੱਕ ਸੀਮਤ ਰੱਖੋ। ਪੂਰੇ ਖਾਤੇ ਲਈ A1 ਦੀ ਮਹੀਨਾਵਾਰ ਹੱਦ ਵੱਧ ਤੋਂ ਵੱਧ 2 OCPU ਅਤੇ 12 GB RAM ਦੇ ਬਰਾਬਰ ਹੈ। ਬੂਟ ਅਤੇ ਬਲਾਕ ਵਾਲਿਊਮਾਂ ਲਈ ਕੁੱਲ 200 GB ਹਨ।

Oracle E2 Micro ਇੱਕੋ ਉਪਲਬਧਤਾ ਡੋਮੇਨ ਤੱਕ ਸੀਮਤ ਹੋ ਸਕਦੀ ਹੈ। ਜੇ A1 ਲਈ ਥਾਂ ਨਹੀਂ ਤਾਂ Fault Domain ਦੀ ਚੋਣ ਆਪਣੇ ਆਪ ਹੋਣ ਦਿਓ। ਛੋਟੀ VM ਜਾਂ ਮੁੱਖ ਖੇਤਰ ਦਾ ਹੋਰ ਯੋਗ ਡੋਮੇਨ ਅਜ਼ਮਾਓ ਜਾਂ ਉਡੀਕ ਕਰੋ। PAYG ਨਾਲ ਹੱਦਾਂ ਤੇ ਮਦਦ ਬਦਲ ਸਕਦੀਆਂ ਹਨ ਪਰ ਥਾਂ ਦੀ ਗਾਰੰਟੀ ਨਹੀਂ ਅਤੇ ਫ਼ੀਸ ਲੱਗ ਸਕਦੀ ਹੈ।

[ਮੁਫ਼ਤ ਹੱਦਾਂ · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. ਕੰਪਿਊਟਰ ਉੱਤੇ ਪੈਕੇਜ ਤਿਆਰ ਕਰੋ

ZIP ਖੋਲ੍ਹ ਕੇ `Cargo.toml` ਵਾਲੇ ਫੋਲਡਰ ਵਿੱਚ ਟਰਮੀਨਲ ਖੋਲ੍ਹੋ। ਸਿਰਫ਼ ਆਪਣੇ ਪ੍ਰਦਾਤਾ ਦੀਆਂ ਕਮਾਂਡਾਂ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਚਲਾਓ। Windows ਉੱਤੇ `py` ਵਰਤ ਸਕਦੇ ਹੋ। ਦਿਖਾਇਆ SHA-256 ਸੰਭਾਲੋ। ਪੈਕੇਜ ਵਿੱਚ OceanoHub Lite (Rust) ਹੈ।

[ZIP ਡਾਊਨਲੋਡ · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

`PROJECT_ID`, `VM` ਤੇ `ZONE` ਦੀ ਥਾਂ ਪ੍ਰੋਜੈਕਟ ID, ਮਸ਼ੀਨ ਦਾ ਨਾਂ ਅਤੇ ਜ਼ੋਨ ਲਿਖੋ। Oracle ਲਈ `KEY` ਦੀ ਥਾਂ ਨਿੱਜੀ SSH ਕੁੰਜੀ ਦਾ ਰਾਹ ਤੇ `HOST` ਦੀ ਥਾਂ ਸਰਵਰ ਦਾ IP ਲਿਖੋ।

**[Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install) · x86_64**

```sh
gcloud init
python3 deploy/prepare.py --arch x64
gcloud compute scp oceanohub-community-0.7.0-linux-x64.tar.gz VM:~/oh-community-0.7.0.tar.gz --project=PROJECT_ID --zone=ZONE --tunnel-through-iap
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap
```

**Oracle Cloud · aarch64**

```sh
python3 deploy/prepare.py --arch arm64
scp -i "KEY" oceanohub-community-0.7.0-linux-arm64.tar.gz ubuntu@HOST:~/oh-community-0.7.0.tar.gz
ssh -i "KEY" ubuntu@HOST
```

## 2. VM ਉੱਤੇ ਇੰਸਟਾਲ ਕਰੋ

SSH ਸੈਸ਼ਨ ਵਿੱਚ ਬਣਤਰ ਅਤੇ ਭੇਜੀ ਫਾਈਲ ਜਾਂਚੋ।

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

ਜੇ SHA-256 ਕੰਪਿਊਟਰ ਵਾਲੇ ਮੁੱਲ ਨਾਲ ਨਾ ਮਿਲੇ ਤਾਂ ਰੁਕੋ। ਜੇ ਮਿਲੇ ਤਾਂ ਨਵੇਂ ਫੋਲਡਰ ਵਿੱਚ ਇੰਸਟਾਲ ਕਰਕੇ **OK** ਵੇਖੋ।

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. ਨਿੱਜੀ ਪੈਨਲ ਖੋਲ੍ਹੋ

ਕੰਪਿਊਟਰ ਦੇ ਦੂਜੇ ਟਰਮੀਨਲ ਵਿੱਚ ਢੁਕਵੀਂ ਸੁਰੰਗ ਖੁੱਲ੍ਹੀ ਰੱਖੋ। 3420 ਤੇ 8080 ਪੋਰਟ ਇੰਟਰਨੈੱਟ ਲਈ ਨਾ ਖੋਲ੍ਹੋ। ਹੇਠਲੇ ਲਿੰਕ SSH ਰਾਹੀਂ VM ਤੱਕ ਜਾਂਦੇ ਹਨ।

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [ਸਾਈਟ ਖੋਲ੍ਹੋ](http://127.0.0.1:8080)

## 4. ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ ਅਤੇ ਪਿਛਲਾ ਸੰਸਕਰਣ ਵਾਪਸ ਲਿਆਓ

ਨਿੱਜੀ SSH ਟਰਮੀਨਲ ਵਿੱਚ `sudo cat /var/lib/oceanohub/admin.key` ਨਾਲ ਕੁੰਜੀ ਲਵੋ। ਪੈਨਲ ਵਿੱਚ ਸੰਸਕਰਣ ਨੂੰ ਨਾਂ ਦਿਓ, ਮੁੱਢ ਵਿੱਚ `index.html` ਵਾਲਾ ਜਨਤਕ ਫੋਲਡਰ ਚੁਣੋ ਅਤੇ ਕੁੰਜੀ ਨਾਲ ਪੁਸ਼ਟੀ ਕਰੋ। ਗੁਪਤ ਜਾਣਕਾਰੀ ਨਾ ਭੇਜੋ। ਪ੍ਰਤੀ ਸੰਸਕਰਣ 1,000 ਫਾਈਲਾਂ ਅਤੇ 8 MiB ਦੀ ਹੱਦ ਹੈ। ਨਮੂਨੇ ਲਈ `inicio` ਚਾਲੂ ਕਰੋ।

| Português (Brasil) | ਪੰਜਾਬੀ |
| --- | --- |
| Nova publicação | ਨਵੀਂ ਰੀਲੀਜ਼ |
| Abrir site | ਸਾਈਟ ਖੋਲ੍ਹੋ |
| Ativar | ਸਰਗਰਮ ਕਰੋ |
| Domínio e HTTPS | ਡੋਮੇਨ ਅਤੇ HTTPS |
| Planejador de VM | VM ਯੋਜਨਾਕਾਰ |
| Idioma | ਭਾਸ਼ਾ |
| Automático | ਆਪਣੇ ਆਪ |

<a id="https"></a>

## 5. HTTPS ਰਾਹੀਂ ਸਾਈਟ ਦਿਖਾਓ

ਜਨਤਕ ਰਸਤੇ ਦਾ ਖ਼ਰਚਾ ਵੇਖੋ। DNS ਨੂੰ ਜਨਤਕ ਪਤੇ ਵੱਲ ਮੋੜੋ। ਸਾਈਟ ਲਈ ਸਿਰਫ਼ TCP 80 ਅਤੇ 443 ਖੋਲ੍ਹੋ, Caddy ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ Caddyfile ਵਿੱਚ `site.example.org` ਦੀ ਥਾਂ ਆਪਣਾ ਡੋਮੇਨ ਦਿਓ। ਪੈਨਲ ਸਿਰਫ਼ SSH ਰਾਹੀਂ ਖੋਲ੍ਹੋ।

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

ਅੱਪਡੇਟ ਤੋਂ ਪਹਿਲਾਂ `/var/lib/oceanohub` ਦੀ ਨਿੱਜੀ ਕਾਪੀ ਰੱਖੋ। ਅਖੀਰ ਵਿੱਚ ਡਿਸਕਾਂ, ਰਾਖਵੇਂ IP ਤੇ ਬਿੱਲ ਵੇਖੋ। VM ਰੋਕਣ ਤੋਂ ਬਾਅਦ ਵੀ ਕੁਝ ਖ਼ਰਚੇ ਜਾਰੀ ਰਹਿ ਸਕਦੇ ਹਨ।

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
