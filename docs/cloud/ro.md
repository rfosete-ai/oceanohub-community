# OceanoHub Community · Română

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Planificator VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Capturi de ecran](../GALERIA.md) · [MIT](../../LICENSE) · [Planificator offline](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Descarcă Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Instalează](../WORDPRESS.md) · [Fișiere · SFTP](../FILES.md)

Site web / Blog · 1 GiB · Magazin · 2 GiB. Pregătește mașina virtuală o dată prin SSH. Memoria afișată este estimativă. Verifică prețurile înainte să adaugi resurse.

OceanoHub Community este ediția Lite gratuită și cu sursă deschisă a [OceanoHub](https://oceanohub.com/). Codul versiunii complete rămâne privat. Poți îmbunătăți această ediție scrisă în Rust și [propune modificări](../../CONTRIBUTING.md).

## Găzduiește un site static pe o mașină virtuală mică

Alege un singur furnizor. Un administrator poate gestiona un site și până la 24 de versiuni pe mașină. Accesezi panoul privat de pe calculator printr-un tunel SSH. Serviciul rămâne pornit după închiderea tunelului.

> Programul este gratuit sub licența MIT. Creditele de probă expiră. Verifică utilizarea întregului cont și tarifele pentru discuri, IP și trafic. O alertă de buget nu oprește singură cheltuielile.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Pentru E2 recomandăm Google. Creează un proiect cu facturare activă și activează Compute Engine și IAP. Folosește o singură mașină în us-central1, us-east1 sau us-west1, fără IPv4 extern, NAT sau echilibrator de sarcină. Permite TCP 22 pe această mașină doar din 35.235.240.0/20 și acordă drepturi pentru tunelul IAP și SSH. După probă ai nevoie de un cont de facturare activ. Cota lunară comună include orele unei mașini, 30 GB-lună de disc standard și 1 GB de trafic din America de Nord către destinații eligibile, exceptând China și Australia.

[Cote gratuite · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Pentru Arm, înregistrează-te la Oracle și alege regiunea de bază, o imagine Ubuntu eligibilă și cheia SSH publică. Pentru SSH direct verifică prețul IP-ului public și limitează TCP 22 la IP-ul tău. Cota lunară A1 pentru tot contul echivalează cu cel mult 2 OCPU și 12 GB RAM. Volumele de pornire și cele bloc împart 200 GB.

E2 Micro de la Oracle poate fi limitată la un domeniu de disponibilitate. Dacă nu există capacitate A1, lasă selecția automată pentru Fault Domain, încearcă o mașină mai mică sau alt domeniu eligibil în regiunea de bază ori așteaptă. PAYG poate schimba limitele și asistența, dar nu garantează capacitatea și poate genera costuri.

[Cote gratuite · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Pregătirea pe calculator

Dezarhivează fișierul ZIP și deschide un terminal în folderul cu `Cargo.toml`. Rulează pe rând doar comenzile furnizorului ales. Pe Windows poți folosi `py`. Păstrează valoarea SHA-256 afișată. Pachetul include OceanoHub Lite (Rust).

[Descarcă ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Înlocuiește `PROJECT_ID`, `VM` și `ZONE` cu ID-ul proiectului, numele instanței și zona. Pentru Oracle pune calea către cheia SSH privată în loc de `KEY` și IP-ul serverului în loc de `HOST`.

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

## 2. Instalarea pe mașina virtuală

Verifică arhitectura și fișierul în sesiunea SSH.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Oprește-te dacă SHA-256 diferă de valoarea de pe calculator. Dacă se potrivește, instalează într-un director nou și caută **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Accesul la panoul privat

Ține tunelul deschis într-un al doilea terminal pe calculator. Nu expune porturile 3420 și 8080 pe internet. Linkurile de mai jos folosesc SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Deschide site-ul](http://127.0.0.1:8080)

## 4. Publicare și restaurare

Citește cheia într-un terminal SSH privat cu `sudo cat /var/lib/oceanohub/admin.key`. Denumește versiunea, alege folderul public cu `index.html` la rădăcină și confirmă cu cheia. Nu încărca date de acces. Limita este de 1.000 de fișiere și 8 MiB pe versiune. Activează `inicio` pentru exemplul inițial.

| Português (Brasil) | Română |
| --- | --- |
| Nova publicação | Publicare nouă |
| Abrir site | Deschide site-ul |
| Ativar | Activează |
| Domínio e HTTPS | Domeniu și HTTPS |
| Planejador de VM | Planificator VM |
| Idioma | Limbă |
| Automático | Automat |

<a id="https"></a>

## 5. Acces prin HTTPS

Verifică tariful rutei publice. Îndreaptă DNS spre adresa publică, deschide pentru site doar TCP 80 și 443 și instalează Caddy. Înlocuiește `site.example.org` în Caddyfile cu domeniul tău. Păstrează panoul în spatele tunelului SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Înainte de actualizare salvează o copie privată a directorului `/var/lib/oceanohub`. La final verifică discurile, IP-urile rezervate și factura. Chiar și după oprirea mașinii unele resurse pot genera costuri.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
