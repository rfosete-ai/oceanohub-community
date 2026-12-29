# OceanoHub Community · Norsk bokmål

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM-planlegger](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Skjermbilder](../GALERIA.md) · [MIT](../../LICENSE) · [Frakoblet planlegger](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · Last ned Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Installer](../WORDPRESS.md) · [Filer · SFTP](../FILES.md)

Nettsted / Blogg · 1 GiB · Nettbutikk · 2 GiB. Klargjør VM-en én gang via SSH. Minnebehovet er anslått. Sjekk kostnadene før du legger til ressurser.

OceanoHub Community er den gratis Lite-utgaven av [OceanoHub](https://oceanohub.com/) med åpen kildekode. Kildekoden til fullversjonen forblir privat. Du kan forbedre denne Rust-utgaven og [foreslå endringer](../../CONTRIBUTING.md).

## Drift et statisk nettsted på en liten virtuell server

Velg én leverandør. Én administrator håndterer ett nettsted med opptil 24 versjoner på serveren. Du åpner det private panelet via en SSH-tunnel fra datamaskinen din. Tjenesten fortsetter å kjøre når du lukker tunnelen.

> Programmet er gratis med MIT-lisens. Prøvekreditter utløper. Sjekk forbruket på hele kontoen og priser for disk, IP og trafikk. Et budsjettvarsel stanser ikke kostnadene av seg selv.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

For E2 anbefaler vi Google. Registrer deg, opprett et prosjekt med fakturering og slå på Compute Engine og IAP. Velg én VM i us-central1, us-east1 eller us-west1 uten ekstern IPv4, NAT eller lastbalanserer. Tillat bare TCP 22 fra 35.235.240.0/20 til denne maskinen. Gi administratoren tilgang til IAP-tunnel og SSH. Etter prøveperioden trenger du en aktiv faktureringskonto. Den delte månedskvoten dekker timene for én VM, 30 GB-måneder standarddisk og 1 GB utgående trafikk fra Nord-Amerika til godkjente mål unntatt Kina og Australia.

[Gratiskvoter · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

For Arm registrerer du deg hos Oracle, velger hjemmeregion, bruker et godkjent Ubuntu-avtrykk og legger til den offentlige SSH-nøkkelen din. Ved direkte SSH må du sjekke prisen på offentlig IP og begrense TCP 22 til din IP. Hele kontoen deler en månedlig A1-kvote tilsvarende opptil 2 OCPU og 12 GB RAM. Oppstarts- og blokkvolumer deler 200 GB.

Oracle E2 Micro kan være begrenset til ett tilgjengelighetsdomene. Hvis det mangler A1-kapasitet, la systemet velge feildomene automatisk. Prøv en mindre VM eller et annet godkjent tilgjengelighetsdomene i hjemmeregionen, eller vent. PAYG kan endre grenser og støtte, men garanterer ikke kapasitet og kan føre til kostnader.

[Gratiskvoter · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Forbered på datamaskinen

Pakk ut ZIP-filen og åpne en terminal i mappen med `Cargo.toml`. Kjør bare kommandoene for leverandøren din, én om gangen. På Windows kan du bruke `py`. Ta vare på SHA-256-verdien som vises. OceanoHub Lite (Rust) følger med.

[Last ned ZIP · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

Erstatt `PROJECT_ID`, `VM` og `ZONE` med prosjekt-ID, instansnavn og sone. For Oracle er `KEY` banen til den private SSH-nøkkelen og `HOST` serverens IP.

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

## 2. Installer på serveren

Kontroller arkitekturen og filen i SSH-økten.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

Stopp hvis SHA-256 avviker fra verdien på datamaskinen. Hvis verdiene stemmer, installer i en ny mappe og se etter **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Åpne det private panelet

Hold riktig tunnel åpen i en annen terminal på datamaskinen. Ikke åpne port 3420 og 8080 mot internett. Lenkene nedenfor går til serveren via SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Åpne nettsted](http://127.0.0.1:8080)

## 4. Publiser og gjenopprett

Les skrivenøkkelen med `sudo cat /var/lib/oceanohub/admin.key` i en privat SSH-terminal. Gi versjonen et navn, velg en offentlig mappe med `index.html` i roten og bekreft med nøkkelen. Ikke last opp påloggingsinformasjon. Hver versjon har plass til 1 000 filer og 8 MiB. Aktiver `inicio` for å gjenopprette eksempelet.

| Português (Brasil) | Norsk bokmål |
| --- | --- |
| Nova publicação | Ny publisering |
| Abrir site | Åpne nettsted |
| Ativar | Aktiver |
| Domínio e HTTPS | Domene og HTTPS |
| Planejador de VM | VM-planlegger |
| Idioma | Språk |
| Automático | Automatisk |

<a id="https"></a>

## 5. Gjør nettstedet tilgjengelig med HTTPS

Kontroller prisen for offentlig tilgang. Pek DNS mot den offentlige adressen, åpne bare TCP 80 og 443 for nettstedet og installer Caddy. Erstatt `site.example.org` i Caddyfile med eget domene. La panelet være bak SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Lagre en privat kopi av `/var/lib/oceanohub` før oppdatering. Sjekk disker, reserverte IP-adresser og fakturering når du er ferdig. Enkelte ressurser kan fortsatt koste penger etter at maskinen er stoppet.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
