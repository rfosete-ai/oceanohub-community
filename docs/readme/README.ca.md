# OceanoHub Community · Català

> **OceanoHub ha funcionat amb només 208 MiB de RAM**
>
> En una màquina virtual amb Debian 12 i sense espai d’intercanvi, la versió 0.6.0 va atendre 360 peticions HTTP. En cadascun dels sis cicles va publicar una pàgina d’1 MiB i va restaurar la versió anterior. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Guia d’instal·lació](../cloud/ca.md) · [Demostració](https://oceanohub.com/apps/oceanohub-community/demo/) · [Planificador de VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · Lloc web · Blog · Botiga](../WORDPRESS.md)** · Fes servir un altre domini o subdomini. La botiga instal·la WooCommerce sense activar els pagaments. [📷](../GALERIA.md#wordpress)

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
