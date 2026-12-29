<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Svenska

**[WordPress · 0.7.1 · Webbplats · Blogg · Butik](../WORDPRESS.md)** · Använd en separat domän eller underdomän. Butiken installerar WooCommerce utan att aktivera betalningar. [📷](../GALERIA.md#wordpress)

**[Ladda ner · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Filer · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Prova gratis** · Tillfälligt test i webbläsaren utan domän eller server. Använd testdata och exportera innan du stänger eller laddar om.

**Använd min server** · Webbplats / Blogg · 1 GiB · Butik · 2 GiB. Förbered datorn en gång via SSH. Minnesbehovet är uppskattat. Kontrollera kostnaderna innan du lägger till resurser.

### Statisk webbplats · 0.6.0

> **OceanoHub kördes med bara 208 MiB RAM**
>
> På en virtuell maskin med Debian 12 utan växlingsutrymme hanterade version 0.6.0 totalt 360 HTTP-anrop. I var och en av sex omgångar publicerade den en sida på 1 MiB och återställde föregående version. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Installationsguide](../cloud/sv.md) · [Demo](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM-planerare](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Jämförelse av kontrollpaneler för webbhotell

| Panel | Licens | Serverns RAM | Användning |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Gratis · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | En statisk webbplats med versionsåterställning |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Betald | 2 GB (Ubuntu) | Ett konto med e-post och databaser |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Betald | 1 GB + 1 GB swap (Linux) | Upp till 10 domäner |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Gratis eller Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Gratis | 1 GB (utan SpamAssassin + ClamAV) | DNS, e-post och säkerhetskopior |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Gratis | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Gratis på egen server | 2 GB (rekommenderat) | Driftsättning via Git och hantering av containrar |

208 MiB var den minsta mängd RAM som den virtuella maskinen klarade testet med. I produktion kan mer minne krävas. Övriga siffror är leverantörernas krav eller rekommendationer. [Testmetod och källor](../COMPARE.md)

OceanoHub Community är den kostnadsfria Lite-utgåvan av [OceanoHub](https://oceanohub.com/) med öppen källkod. Källkoden till den fullständiga versionen är privat. Du kan förbättra den här Rust-utgåvan och [föreslå ändringar](../../CONTRIBUTING.md).
