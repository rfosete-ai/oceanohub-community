<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Suomi

**[WordPress · 0.7.1 · Verkkosivusto · Blogi · Verkkokauppa](../WORDPRESS.md)** · Käytä erillistä verkkotunnusta tai aliverkkotunnusta. Kauppa asentaa WooCommercen ottamatta maksuja käyttöön. [📷](../GALERIA.md#wordpress)

**[Lataa · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Tiedostot · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Kokeile ilmaiseksi** · Tilapäinen selainkokeilu ilman verkkotunnusta tai palvelinta. Käytä testitietoja ja vie tiedot ennen sulkemista tai päivittämistä.

**Käytä omaa palvelinta** · Verkkosivusto / Blogi · 1 GiB · Verkkokauppa · 2 GiB. Valmistele virtuaalikone kerran SSH:n kautta. Muistin tarve on arvio. Tarkista kulut ennen resurssien lisäämistä.

### Staattinen sivusto · 0.6.0

> **OceanoHub toimi vain 208 MiB:n keskusmuistilla**
>
> Debian 12 -virtuaalikoneessa ei ollut sivutustilaa. Versio 0.6.0 käsitteli 360 HTTP-pyyntöä ja julkaisi jokaisella kuudella testikierroksella 1 MiB:n sivun sekä palautti sen edellisen version. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Asennusohje](../cloud/fi.md) · [Esittely](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM-suunnittelija](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Verkkohotellien hallintapaneelien vertailu

| Paneeli | Lisenssi | Palvelimen RAM | Käyttötarkoitus |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Maksuton · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Yksi staattinen sivusto ja versioiden palautus |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Maksullinen | 2 GB (Ubuntu) | Yksi tili, sähköposti ja tietokannat |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Maksullinen | 1 GB + 1 GB swap (Linux) | Enintään 10 verkkotunnusta |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Maksuton tai Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Maksuton | 1 GB (SpamAssassin + ClamAV pois käytöstä) | DNS, sähköposti ja varmuuskopiot |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Maksuton | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Maksuton omalla palvelimella | 2 GB (suositus) | Julkaisu Gitillä ja konttien hallinta |

208 MiB oli pienin keskusmuistin määrä, jolla virtuaalikone läpäisi testin. Tuotannossa voidaan tarvita enemmän muistia. Muut luvut ovat toimittajien vaatimuksia tai suosituksia. [Testimenetelmä ja lähteet](../COMPARE.md)

OceanoHub Community on [OceanoHubin](https://oceanohub.com/) maksuton ja avoimen lähdekoodin Lite-versio. Täysversion lähdekoodi on yksityinen. Voit parantaa tätä Rustilla kirjoitettua versiota ja [ehdottaa muutoksia](../../CONTRIBUTING.md).
