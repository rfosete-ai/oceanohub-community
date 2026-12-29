<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Català

**[WordPress · 0.7.1 · Lloc web · Blog · Botiga](../WORDPRESS.md)** · Fes servir un altre domini o subdomini. La botiga instal·la WooCommerce sense activar els pagaments. [📷](../GALERIA.md#wordpress)

**[Baixa · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Fitxers · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Prova de franc** · Prova temporal al navegador sense domini ni servidor. Fes servir dades fictícies i exporta abans de tancar o tornar a carregar.

**Fes servir el meu servidor** · Lloc web / Blog · 1 GiB · Botiga · 2 GiB. Prepara la VM una vegada per SSH. La memòria és una estimació. Comprova els costos abans d’ampliar els recursos.

### Lloc estàtic · 0.6.0

> **OceanoHub ha funcionat amb només 208 MiB de RAM**
>
> En una màquina virtual amb Debian 12 i sense espai d’intercanvi, la versió 0.6.0 va atendre 360 peticions HTTP. En cadascun dels sis cicles va publicar una pàgina d’1 MiB i va restaurar la versió anterior. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Guia d’instal·lació](../cloud/ca.md) · [Demostració](https://oceanohub.com/apps/oceanohub-community/demo/) · [Planificador de VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Comparativa de taulers d’allotjament

| Tauler | Llicència | RAM del servidor | Ús habitual |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Gratuït · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Un lloc estàtic amb restauració de versions |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | De pagament | 2 GB (Ubuntu) | Un compte amb correu i bases de dades |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | De pagament | 1 GB + 1 GB swap (Linux) | Fins a 10 dominis |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Gratuït o Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Gratuït | 1 GB (sense SpamAssassin + ClamAV) | DNS, correu i còpies de seguretat |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Gratuït | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Gratuït en un servidor propi | 2 GB (recomanats) | Desplegament amb Git i contenidors |

208 MiB és la quantitat de RAM més baixa amb què la màquina virtual va superar la prova. En producció en pot caldre més. Les altres xifres són requisits o recomanacions dels proveïdors. [Mètode de prova i fonts](../COMPARE.md)

OceanoHub Community és l’edició Lite gratuïta i de codi obert d’[OceanoHub](https://oceanohub.com/). El codi de la versió completa continua sent privat. Pots millorar aquesta edició escrita en Rust i [proposar canvis](../../CONTRIBUTING.md).
