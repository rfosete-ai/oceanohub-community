<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Norsk bokmål

**[WordPress · 0.7.1 · Nettsted · Blogg · Nettbutikk](../WORDPRESS.md)** · Bruk et eget domene eller underdomene. Butikken installerer WooCommerce uten å aktivere betalinger. [📷](../GALERIA.md#wordpress)

**[Last ned · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Filer · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Prøv gratis** · Midlertidig test i nettleseren uten domene eller server. Bruk testdata og eksporter før du lukker eller laster inn på nytt.

**Bruk min server** · Nettsted / Blogg · 1 GiB · Nettbutikk · 2 GiB. Klargjør VM-en én gang via SSH. Minnebehovet er anslått. Sjekk kostnadene før du legger til ressurser.

### Statisk nettsted · 0.6.0

> **OceanoHub kjørte med bare 208 MiB RAM**
>
> På en virtuell maskin med Debian 12 uten vekselminne håndterte versjon 0.6.0 totalt 360 HTTP-forespørsler. I hver av seks runder publiserte den en side på 1 MiB og gjenopprettet den forrige versjonen. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Installasjonsveiledning](../cloud/nb.md) · [Demo](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM-planlegger](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Sammenligning av kontrollpaneler for webhotell

| Panel | Lisens | Serverens RAM | Bruksområde |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Gratis · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Ett statisk nettsted med gjenoppretting av versjoner |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Betalt | 2 GB (Ubuntu) | Én konto med e-post og databaser |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Betalt | 1 GB + 1 GB swap (Linux) | Opptil 10 domener |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Gratis eller Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Gratis | 1 GB (uten SpamAssassin + ClamAV) | DNS, e-post og sikkerhetskopier |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Gratis | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Gratis på egen server | 2 GB (anbefalt) | Utrulling via Git og administrasjon av containere |

208 MiB var den minste mengden RAM som den virtuelle maskinen besto testen med. I produksjon kan det være behov for mer minne. De andre tallene er leverandørenes krav eller anbefalinger. [Testmetode og kilder](../COMPARE.md)

OceanoHub Community er den gratis Lite-utgaven av [OceanoHub](https://oceanohub.com/) med åpen kildekode. Kildekoden til fullversjonen forblir privat. Du kan forbedre denne Rust-utgaven og [foreslå endringer](../../CONTRIBUTING.md).
