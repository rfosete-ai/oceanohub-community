# OceanoHub Community · Svenska

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM-planerare](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Skärmbilder](../GALERIA.md) · [MIT](../../LICENSE) · [Offlineplanerare](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Ladda ner Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Installera](../WORDPRESS.md) · [Filer · SFTP](../FILES.md)

Webbplats / Blogg · 1 GiB · Butik · 2 GiB. Förbered datorn en gång via SSH. Minnesbehovet är uppskattat. Kontrollera kostnaderna innan du lägger till resurser.

OceanoHub Community är den kostnadsfria Lite-utgåvan av [OceanoHub](https://oceanohub.com/) med öppen källkod. Källkoden till den fullständiga versionen är privat. Du kan förbättra den här Rust-utgåvan och [föreslå ändringar](../../CONTRIBUTING.md).

## Kör en statisk webbplats på en liten virtuell server

Välj en leverantör. En administratör hanterar en webbplats och upp till 24 versioner på servern. Öppna den privata kontrollpanelen via en SSH-tunnel från din dator. Tjänsten fortsätter när du stänger tunneln.

> Programmet är gratis med MIT-licens. Provkrediter löper ut. Kontrollera hela kontots användning och priser för disk, IP och trafik. En budgetvarning stoppar inte i sig kostnader.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

För E2 rekommenderar vi Google. Registrera dig, skapa ett projekt med fakturering och aktivera Compute Engine och IAP. Välj en VM i us-central1, us-east1 eller us-west1 utan extern IPv4, NAT eller lastbalanserare. Tillåt TCP 22 till maskinen bara från 35.235.240.0/20 och ge administratören behörighet till IAP-tunneln och SSH. Efter provperioden behövs ett aktivt faktureringskonto. Den gemensamma månadskvoten täcker en VM:s timmar, 30 GB-månader standarddisk och 1 GB utgående trafik från Nordamerika till godkända mål utom Kina och Australien.

[Gratiskvoter · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

För Arm registrerar du dig hos Oracle, väljer hemregion och en godkänd Ubuntu-avbild och lägger till din publika SSH-nyckel. Vid direkt SSH kontrollerar du priset för publik IP och begränsar TCP 22 till din IP. Kontots månadskvot för A1 motsvarar högst 2 OCPU och 12 GB RAM. Start- och blockvolymer delar på 200 GB.

Oracles E2 Micro kan vara begränsad till en enda tillgänglighetsdomän. Om A1 saknar kapacitet, låt systemet välja feldomän automatiskt. Prova en mindre maskin, en annan godkänd tillgänglighetsdomän i hemregionen eller vänta. PAYG kan ändra gränser och support men garanterar inte kapacitet och kan medföra kostnader.

[Gratiskvoter · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Förbered på datorn

Packa upp ZIP-filen och öppna en terminal i mappen med `Cargo.toml`. Kör bara din leverantörs kommandon, ett i taget. I Windows kan du använda `py`. Spara SHA-256-värdet som visas. OceanoHub Lite (Rust) ingår.

[Hämta ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Byt ut `PROJECT_ID`, `VM` och `ZONE` mot projekt-ID, instansnamn och zon. För Oracle anger du sökvägen till den privata SSH-nyckeln för `KEY` och serverns IP för `HOST`.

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

## 2. Installera på servern

Kontrollera arkitektur och överförd fil i SSH-sessionen.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Avbryt om SHA-256 skiljer sig från värdet på datorn. Om det stämmer, installera i en ny mapp och kontrollera att **OK** visas.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Öppna den privata panelen

Håll rätt tunnel öppen i en andra terminal på datorn. Håll portarna 3420 och 8080 stängda mot internet. Länkarna nedan når servern via SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Öppna webbplatsen](http://127.0.0.1:8080)

## 4. Publicera och återställ

Läs skrivnyckeln med `sudo cat /var/lib/oceanohub/admin.key` i en privat SSH-terminal. Namnge versionen, välj en offentlig mapp med `index.html` i roten och bekräfta med nyckeln. Ladda inte upp hemligheter. Varje version får innehålla högst 1 000 filer och 8 MiB. Aktivera `inicio` för att återställa exemplet.

| Português (Brasil) | Svenska |
| --- | --- |
| Nova publicação | Ny publicering |
| Abrir site | Öppna webbplats |
| Ativar | Aktivera |
| Domínio e HTTPS | Domän och HTTPS |
| Planejador de VM | VM-planerare |
| Idioma | Språk |
| Automático | Automatiskt |

<a id="https"></a>

## 5. Visa webbplatsen via HTTPS

Kontrollera kostnaden för publik åtkomst. Rikta DNS mot den publika adressen, öppna endast TCP 80 och 443 för webbplatsen och installera Caddy. Byt ut `site.example.org` i Caddyfile mot din domän. Behåll panelen bakom SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Spara en privat kopia av `/var/lib/oceanohub` före uppdateringar. Kontrollera diskar, reserverade IP-adresser och fakturering när du är klar. Kostnader kan kvarstå även när servern är stoppad.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
