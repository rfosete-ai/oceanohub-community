# OceanoHub Community · Français

> **OceanoHub a fonctionné avec seulement 208 MiB de RAM**
>
> Sur une machine virtuelle Debian 12 sans espace d’échange, la version 0.6.0 a traité 360 requêtes HTTP. À chacun des six cycles, elle a publié une page de 1 MiB puis restauré la version précédente. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Guide d’installation](../cloud/fr.md) · [Démo](https://oceanohub.com/apps/oceanohub-community/demo/) · [Planificateur de VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · Site web · Blog · Boutique](../WORDPRESS.md)** · Utilisez un autre domaine ou sous-domaine. La boutique installe WooCommerce sans activer les paiements. [📷](../GALERIA.md#wordpress)

## Comparatif des panneaux d’hébergement

| Panneau | Licence | RAM du serveur | Usage courant |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Gratuit · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Un site statique avec retour à une version antérieure |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Payant | 2 GB (Ubuntu) | Un compte avec messagerie et bases de données |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Payant | 1 GB + 1 GB swap (Linux) | Jusqu’à 10 domaines |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Gratuit ou Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Gratuit | 1 GB (sans SpamAssassin + ClamAV) | DNS, messagerie et sauvegardes |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Gratuit | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Gratuit en auto-hébergement | 2 GB (recommandés) | Déploiement via Git et conteneurs |

208 MiB est la plus petite quantité de RAM avec laquelle la machine virtuelle a réussi le test. La production peut en demander davantage. Les autres chiffres proviennent des prérequis ou recommandations des éditeurs. [Méthode et sources](../COMPARE.md)

OceanoHub Community est l’édition Lite gratuite et libre d’[OceanoHub](https://oceanohub.com/). La version complète reste privée. Vous pouvez améliorer cette édition en Rust et [proposer vos modifications](../../CONTRIBUTING.md).
