# OceanoHub Community · Română

> **OceanoHub a rulat cu doar 208 MiB de RAM**
>
> Pe o mașină virtuală Debian 12 fără swap, versiunea 0.6.0 a răspuns la 360 de cereri HTTP. În fiecare dintre cele șase cicluri a publicat o pagină de 1 MiB și a restaurat versiunea anterioară. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Ghid de instalare](../cloud/ro.md) · [Demonstrație](https://oceanohub.com/apps/oceanohub-community/demo/) · [Planificator VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · Site web · Blog · Magazin](../WORDPRESS.md)** · Folosește un alt domeniu sau subdomeniu. Magazinul instalează WooCommerce fără a activa plățile. [📷](../GALERIA.md#wordpress)

## Comparație între panourile de găzduire

| Panou | Licență | RAM pe server | Utilizare |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Gratuit · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Un site static cu restaurarea versiunilor |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Cu plată | 2 GB (Ubuntu) | Un cont cu e-mail și baze de date |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Cu plată | 1 GB + 1 GB swap (Linux) | Până la 10 domenii |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Gratuit sau Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Gratuit | 1 GB (fără SpamAssassin + ClamAV) | DNS, e-mail și copii de siguranță |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Gratuit | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Gratuit pe server propriu | 2 GB (recomandat) | Publicare prin Git și gestionarea containerelor |

208 MiB a fost cea mai mică valoare a memoriei RAM cu care mașina virtuală a trecut testul. În producție poate fi nevoie de mai multă memorie. Celelalte valori sunt cerințe sau recomandări ale furnizorilor. [Metoda de testare și sursele](../COMPARE.md)

OceanoHub Community este ediția Lite gratuită și cu sursă deschisă a [OceanoHub](https://oceanohub.com/). Codul versiunii complete rămâne privat. Poți îmbunătăți această ediție scrisă în Rust și [propune modificări](../../CONTRIBUTING.md).
