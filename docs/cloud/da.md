# OceanoHub Community · Dansk

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM-planlægger](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Skærmbilleder](../GALERIA.md) · [MIT](../../LICENSE) · [Offlineplanlægger](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · Hent Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Installer](../WORDPRESS.md) · [Filer · SFTP](../FILES.md)

Websted / Blog · 1 GiB · Butik · 2 GiB. Klargør VM’en én gang via SSH. Hukommelsesbehovet er anslået. Tjek priserne, før du tilføjer ressourcer.

OceanoHub Community er den gratis Lite-udgave af [OceanoHub](https://oceanohub.com/) med åben kildekode. Kildekoden til den fulde udgave forbliver privat. Du kan forbedre denne Rust-udgave og [foreslå ændringer](../../CONTRIBUTING.md).

## Kør et statisk websted på en lille virtuel server

Vælg én udbyder. Én administrator kan styre ét websted og op til 24 versioner på serveren. Åbn det private kontrolpanel via en SSH-tunnel fra din computer. Tjenesten fortsætter, når du lukker tunnelen.

> Programmet er gratis under MIT-licensen. Prøvekreditter udløber. Tjek hele kontoens forbrug og priserne for diske, IP og trafik. En budgetadvarsel stopper ikke i sig selv udgifterne.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Til E2 anbefaler vi Google. Opret en konto og et projekt med fakturering, og aktivér Compute Engine og IAP. Brug én VM i us-central1, us-east1 eller us-west1 uden ekstern IPv4, NAT eller belastningsfordeling. Tillad kun TCP 22 til maskinen fra 35.235.240.0/20. Giv administratoren rettigheder til IAP-tunnel og SSH. Efter prøveperioden kræves en aktiv faktureringskonto. Den fælles månedskvote dækker timerne for én VM, 30 GB-måneder standarddisk og 1 GB udgående trafik fra Nordamerika til omfattede destinationer bortset fra Kina og Australien.

[Gratis kvoter · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Til Arm skal du oprette en Oracle-konto, vælge hjemregionen, bruge et godkendt Ubuntu-image og tilføje din offentlige SSH-nøgle. Tjek prisen for offentlig IP ved direkte SSH, og begræns TCP 22 til din egen IP. Kontoens månedlige A1-kvote svarer til højst 2 OCPU og 12 GB RAM. Opstarts- og blokdiske deler 200 GB.

Oracles E2 Micro kan være begrænset til ét tilgængelighedsdomæne. Mangler der A1-kapacitet, så lad systemet vælge fejldomæne automatisk, prøv en mindre VM eller et andet godkendt tilgængelighedsdomæne i hjemregionen, eller vent. PAYG kan ændre grænser og support, men garanterer ikke kapacitet og kan koste penge.

[Gratis kvoter · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Forbered på computeren

Pak ZIP-filen ud, og åbn en terminal i mappen med `Cargo.toml`. Kør kun din udbyders kommandoer én ad gangen. På Windows kan du bruge `py`. Gem den viste SHA-256-værdi. OceanoHub Lite (Rust) følger med.

[Hent ZIP · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

Erstat `PROJECT_ID`, `VM` og `ZONE` med projekt-id, instansnavn og zone. Til Oracle er `KEY` stien til din private SSH-nøgle og `HOST` serverens IP.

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

## 2. Installér på serveren

Kontrollér arkitekturen og filen i SSH-sessionen.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

Stop, hvis SHA-256 afviger fra værdien på computeren. Hvis den passer, så installér i en ny mappe, og se efter **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Åbn det private panel

Hold den relevante tunnel åben i en anden terminal på computeren. Hold port 3420 og 8080 lukket for internettet. Linkene nedenfor når serveren via SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Åbn websted](http://127.0.0.1:8080)

## 4. Udgiv og gendan

Læs skrivenøglen med `sudo cat /var/lib/oceanohub/admin.key` i en privat SSH-terminal. Navngiv versionen, vælg en offentlig mappe med `index.html` i roden, og bekræft med nøglen. Upload aldrig loginoplysninger. Hver version må indeholde op til 1.000 filer og 8 MiB. Aktivér `inicio` for at gendanne eksemplet.

| Português (Brasil) | Dansk |
| --- | --- |
| Nova publicação | Ny udgivelse |
| Abrir site | Åbn websted |
| Ativar | Aktivér |
| Domínio e HTTPS | Domæne og HTTPS |
| Planejador de VM | VM-planlægger |
| Idioma | Sprog |
| Automático | Automatisk |

<a id="https"></a>

## 5. Giv adgang via HTTPS

Tjek prisen for offentlig adgang. Peg DNS på den offentlige adresse, åbn kun TCP 80 og 443 til webstedet, og installér Caddy. Erstat `site.example.org` med dit domæne i Caddyfile. Behold panelet bag SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Gem en privat kopi af `/var/lib/oceanohub` før opdatering. Tjek diske, reserverede IP-adresser og fakturering til sidst. Visse ressourcer kan koste penge, selv når maskinen er stoppet.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
