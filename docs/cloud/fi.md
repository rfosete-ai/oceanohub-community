# OceanoHub Community · Suomi

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM-suunnittelija](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Kuvakaappaukset](../GALERIA.md) · [MIT](../../LICENSE) · [Paikallinen laskuri](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Lataa Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Asenna](../WORDPRESS.md) · [Tiedostot · SFTP](../FILES.md)

Verkkosivusto / Blogi · 1 GiB · Verkkokauppa · 2 GiB. Valmistele virtuaalikone kerran SSH:n kautta. Muistin tarve on arvio. Tarkista kulut ennen resurssien lisäämistä.

OceanoHub Community on [OceanoHubin](https://oceanohub.com/) maksuton ja avoimen lähdekoodin Lite-versio. Täysversion lähdekoodi on yksityinen. Voit parantaa tätä Rustilla kirjoitettua versiota ja [ehdottaa muutoksia](../../CONTRIBUTING.md).

## Staattinen verkkosivusto pienelle pilvipalvelimelle

Valitse yksi palveluntarjoaja. Yksi ylläpitäjä voi hallita virtuaalikoneella yhtä sivustoa ja enintään 24 versiota. Avaa yksityinen hallintapaneeli omalta tietokoneeltasi SSH-tunnelin kautta. Palvelu jatkaa toimintaansa tunnelin sulkeuduttua.

> Ohjelmisto on maksuton MIT-lisenssillä. Kokeiluhyvitykset vanhenevat. Tarkista koko tilin käyttö sekä levyjen, IP-osoitteiden ja liikenteen hinnat. Pelkkä budjettihälytys ei pysäytä laskutusta.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2-koneelle suosittelemme Googlea. Rekisteröidy, liitä projekti laskutustiliin ja ota Compute Engine ja IAP käyttöön. Valitse yksi kone alueelta us-central1, us-east1 tai us-west1 ilman ulkoista IPv4-osoitetta, NAT-yhdyskäytävää tai kuormantasaajaa. Salli koneen TCP-portti 22 vain verkosta 35.235.240.0/20. Myönnä ylläpitäjälle IAP-tunneli- ja SSH-oikeudet. Kokeilun jälkeen tarvitaan aktiivinen laskutustili. Yhteinen kuukausikiintiö kattaa yhden koneen käyttötunnit, 30 gigatavukuukautta vakiolevyä ja 1 GB liikennettä Pohjois-Amerikasta tuettuihin kohteisiin Kiinaa ja Australiaa lukuun ottamatta.

[Maksuttomat kiintiöt · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm-koneelle rekisteröidy Oracleen, valitse kotialue ja ehdot täyttävä Ubuntu-levykuva ja lisää julkinen SSH-avaimesi. Tarkista suoraa SSH-yhteyttä varten julkisen IP-osoitteen hinta ja rajaa TCP 22 omaan IP-osoitteeseesi. Tilin yhteinen A1-kiintiö vastaa enintään kahta OCPU:ta ja 12 GB muistia koko kuukaudeksi. Käynnistys- ja lohkolevyillä on yhteensä 200 GB.

Oraclen E2 Micro voi olla saatavilla vain yhdellä saatavuusalueella. Jos A1-kapasiteetti on loppu, jätä vika-alueen valinta automaattiseksi, kokeile pienempää konetta tai toista tuettua saatavuusaluetta kotialueella tai odota. PAYG voi muuttaa rajoja ja tukea. Se ei takaa kapasiteettia ja voi aiheuttaa kuluja.

[Maksuttomat kiintiöt · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Valmistele paketti tietokoneella

Pura ZIP ja avaa pääte kansiossa, jossa `Cargo.toml` on. Suorita vain valitsemasi palveluntarjoajan komennot yksi kerrallaan. Windowsissa voit käyttää komentoa `py`. Tallenna näytetty SHA-256-tiiviste. OceanoHub Lite (Rust) sisältyy pakettiin.

[Lataa ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Korvaa `PROJECT_ID`, `VM` ja `ZONE` projektin tunnuksella, koneen nimellä ja vyöhykkeellä. Oraclessa `KEY` on yksityisen SSH-avaimen polku ja `HOST` palvelimen IP-osoite.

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

## 2. Asenna virtuaalikoneelle

Tarkista arkkitehtuuri ja siirretty tiedosto SSH-istunnossa.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Keskeytä, jos SHA-256 poikkeaa tietokoneen arvosta. Jos arvot täsmäävät, asenna uuteen hakemistoon ja varmista, että näet **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Avaa yksityinen paneeli

Pidä oikea tunneli käynnissä tietokoneen toisessa päätteessä. Älä avaa portteja 3420 ja 8080 internetiin. Seuraavat linkit vievät palvelimelle SSH:n kautta.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Avaa sivusto](http://127.0.0.1:8080)

## 4. Julkaise ja palauta

Lue kirjoitusavain yksityisessä SSH-istunnossa komennolla `sudo cat /var/lib/oceanohub/admin.key`. Nimeä versio, valitse julkinen kansio, jonka juuressa on `index.html`, ja vahvista avaimella. Älä lähetä tunnuksia. Versioon mahtuu enintään 1 000 tiedostoa ja 8 MiB. Palauta esimerkki aktivoimalla `inicio`.

| Português (Brasil) | Suomi |
| --- | --- |
| Nova publicação | Uusi julkaisu |
| Abrir site | Avaa sivusto |
| Ativar | Ota käyttöön |
| Domínio e HTTPS | Verkkotunnus ja HTTPS |
| Planejador de VM | VM-suunnittelija |
| Idioma | Kieli |
| Automático | Automaattinen |

<a id="https"></a>

## 5. Tarjoa sivusto HTTPS-yhteydellä

Tarkista julkisen yhteyden hinta. Ohjaa DNS julkiseen osoitteeseen, avaa sivustolle vain TCP-portit 80 ja 443 ja asenna Caddy. Korvaa Caddyfile-tiedostossa `site.example.org` omalla verkkotunnuksellasi. Käytä paneelia vain SSH:n kautta.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Tallenna yksityinen kopio hakemistosta `/var/lib/oceanohub` ennen päivitystä. Tarkista lopuksi levyt, varatut IP-osoitteet ja laskutus. Osa resursseista voi edelleen maksaa koneen pysäyttämisen jälkeen.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
