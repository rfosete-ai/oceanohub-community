# OceanoHub Community · Nederlands

> **OceanoHub draaide met slechts 208 MiB RAM**
>
> Op een virtuele machine met Debian 12 zonder swap verwerkte versie 0.6.0 in totaal 360 HTTP-verzoeken. In elk van de zes rondes publiceerde het systeem een pagina van 1 MiB en herstelde het de vorige versie. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Installatiegids](../cloud/nl.md) · [Demo](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM-planner](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · Website · Blog · Webwinkel](../WORDPRESS.md)** · Gebruik een apart domein of subdomein. De winkel installeert WooCommerce zonder betalingen in te schakelen. [📷](../GALERIA.md#wordpress)

## Hostingpanelen vergeleken

| Paneel | Licentie | Servergeheugen | Toepassing |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Gratis · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Eén statische site met versieherstel |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Betaald | 2 GB (Ubuntu) | Eén account met e-mail en databases |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Betaald | 1 GB + 1 GB swap (Linux) | Tot 10 domeinen |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Gratis of Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Gratis | 1 GB (zonder SpamAssassin + ClamAV) | DNS, e-mail en back-ups |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Gratis | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Gratis op eigen server | 2 GB (aanbevolen) | Implementatie via Git en containers |

208 MiB was de kleinste hoeveelheid RAM waarmee de virtuele machine de test doorstond. In productie kan meer nodig zijn. De andere cijfers zijn eisen of aanbevelingen van de leveranciers. [Testmethode en bronnen](../COMPARE.md)

OceanoHub Community is de gratis opensource Lite-editie van [OceanoHub](https://oceanohub.com/). De broncode van de volledige versie blijft privé. Je kunt deze Rust-editie verbeteren en [wijzigingen indienen](../../CONTRIBUTING.md).
