# OceanoHub Community · Nederlands

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM-planner](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Schermafbeeldingen](../GALERIA.md) · [MIT](../../LICENSE) · [Offline planner](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · Downloaden Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Installeren](../WORDPRESS.md) · [Bestanden · SFTP](../FILES.md)

Website / Blog · 1 GiB · Webwinkel · 2 GiB. Bereid de VM eenmalig voor via SSH. De geheugenbehoefte is geschat. Controleer de kosten voordat u uitbreidt.

OceanoHub Community is de gratis opensource Lite-editie van [OceanoHub](https://oceanohub.com/). De broncode van de volledige versie blijft privé. Je kunt deze Rust-editie verbeteren en [wijzigingen indienen](../../CONTRIBUTING.md).

## Een statische website op een kleine cloud-VM hosten

Kies één aanbieder. Eén beheerder kan op de VM één website met maximaal 24 versies beheren. Open het afgeschermde dashboard via een SSH-tunnel op je computer. De dienst blijft draaien als je de tunnel sluit.

> De software is gratis onder de MIT-licentie. Proeftegoed verloopt. Controleer het verbruik van het hele account en de kosten voor schijven, IP-adressen en verkeer. Een budgetmelding alleen stopt de uitgaven niet.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Voor E2 raden we Google aan. Meld je aan, maak een project met facturering en schakel Compute Engine en IAP in. Gebruik één VM in us-central1, us-east1 of us-west1 zonder extern IPv4-adres, NAT of loadbalancer. Sta op deze VM TCP 22 alleen toe vanaf 35.235.240.0/20 en geef de beheerder rechten voor de IAP-tunnel en SSH. Na de proefperiode is een actief factureringsaccount nodig. Per maand deel je de uren van één VM, 30 GB-maanden standaardschijf en 1 GB uitgaand verkeer vanuit Noord-Amerika naar toegestane bestemmingen behalve China en Australië.

[Gratis limieten · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Voor Arm meld je je aan bij Oracle. Kies je thuisregio en een geschikte gratis Ubuntu-image en voeg je openbare SSH-sleutel toe. Controleer de prijs van het openbare IP-adres en beperk directe SSH via TCP 22 tot je eigen IP. De gedeelde A1-limiet komt voor een hele maand overeen met maximaal 2 OCPU’s en 12 GB RAM. Opstart- en blokvolumes delen 200 GB.

E2 Micro van Oracle kan beperkt zijn tot één beschikbaarheidsdomein. Bij een tekort aan A1-capaciteit laat je het foutdomein automatisch kiezen. Probeer een kleinere VM, een ander geschikt beschikbaarheidsdomein in dezelfde regio of wacht. PAYG kan limieten en ondersteuning wijzigen, maar garandeert geen capaciteit en kan geld kosten.

[Gratis limieten · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Voorbereiden op je computer

Pak de ZIP uit en open een terminal in de map met `Cargo.toml`. Voer alleen de opdrachten van je aanbieder een voor een uit. In Windows kun je `py` gebruiken. Bewaar de getoonde SHA-256. OceanoHub Lite (Rust) zit in het pakket.

[ZIP downloaden · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

Vervang `PROJECT_ID`, `VM` en `ZONE` door de project-ID, instantienaam en zone. Bij Oracle is `KEY` het pad naar je persoonlijke SSH-sleutel en `HOST` het IP-adres van de server.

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

## 2. Installeren op de VM

Controleer de architectuur en het bestand in de SSH-sessie.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

Stop als de SHA-256 afwijkt van die op je computer. Installeer bij een overeenkomst in een nieuwe map en controleer of **OK** verschijnt.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Privédashboard openen

Laat de juiste tunnel in een tweede terminal op je computer openstaan. Houd poorten 3420 en 8080 gesloten voor internet. De links hieronder bereiken de VM via SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Site openen](http://127.0.0.1:8080)

## 4. Publiceren en herstellen

Lees de schrijfsleutel met `sudo cat /var/lib/oceanohub/admin.key` in een afgeschermde SSH-terminal. Geef de versie een naam, kies een openbare map met `index.html` op het hoogste niveau en bevestig met de sleutel. Upload geen inloggegevens. Maximaal 1.000 bestanden en 8 MiB per versie. Activeer `inicio` voor het voorbeeld.

| Português (Brasil) | Nederlands |
| --- | --- |
| Nova publicação | Nieuwe versie |
| Abrir site | Site openen |
| Ativar | Activeren |
| Domínio e HTTPS | Domein en HTTPS |
| Planejador de VM | VM-planner |
| Idioma | Taal |
| Automático | Automatisch |

<a id="https"></a>

## 5. Bezoekers via HTTPS ontvangen

Controleer de kosten van de openbare route. Verwijs DNS naar het openbare adres, open alleen TCP 80 en 443 voor de website en installeer Caddy. Vervang `site.example.org` in het Caddyfile door je domein. Houd het dashboard achter SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Bewaar vóór updates een privékopie van `/var/lib/oceanohub`. Controleer na afloop schijven, gereserveerde IP-adressen en facturering. Na het stoppen van de VM kunnen kosten doorlopen.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
