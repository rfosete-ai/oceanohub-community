<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Čeština

**[WordPress · 0.7.1 · Web · Blog · Obchod](../WORDPRESS.md)** · Použijte jinou doménu nebo subdoménu. Obchod nainstaluje WooCommerce bez aktivace plateb. [📷](../GALERIA.md#wordpress)

**[Stáhnout · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Soubory · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Vyzkoušet zdarma** · Dočasný test v prohlížeči bez domény či serveru. Použijte zkušební data a před zavřením či obnovením je exportujte.

**Použít vlastní server** · Web / Blog · 1 GiB · Obchod · 2 GiB. Jednou připravte virtuální stroj přes SSH. Údaj o paměti je odhad. Před rozšířením zdrojů ověřte cenu.

### Statický web · 0.6.0

> **OceanoHub běžel s pouhými 208 MiB RAM**
>
> Na virtuálním stroji s Debianem 12 bez swapu obsloužila verze 0.6.0 celkem 360 požadavků HTTP. V každém ze šesti cyklů zveřejnila stránku o velikosti 1 MiB a obnovila předchozí verzi. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Průvodce instalací](../cloud/cs.md) · [Ukázka](https://oceanohub.com/apps/oceanohub-community/demo/) · [Plánovač VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Porovnání hostingových panelů

| Panel | Licence | RAM serveru | Využití |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Zdarma · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Jeden statický web s obnovou verzí |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Placený | 2 GB (Ubuntu) | Jeden účet s e-mailem a databázemi |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Placený | 1 GB + 1 GB swap (Linux) | Až 10 domén |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Zdarma nebo Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Zdarma | 1 GB (bez SpamAssassin + ClamAV) | DNS, e-mail a zálohy |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Zdarma | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Zdarma na vlastním serveru | 2 GB (doporučeno) | Nasazování přes Git a správa kontejnerů |

208 MiB byla nejmenší kapacita RAM, se kterou virtuální stroj prošel testem. V produkci může být potřeba více paměti. Ostatní hodnoty jsou požadavky nebo doporučení dodavatelů. [Metodika testu a zdroje](../COMPARE.md)

OceanoHub Community je bezplatná edice Lite projektu [OceanoHub](https://oceanohub.com/) s otevřeným zdrojovým kódem. Zdrojový kód plné verze zůstává soukromý. Tuto edici v jazyce Rust můžete vylepšovat a [navrhovat změny](../../CONTRIBUTING.md).
