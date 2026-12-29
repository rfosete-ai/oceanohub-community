<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Filipino

**[WordPress · 0.7.1 · Website · Blog · Tindahan](../WORDPRESS.md)** · Gumamit ng hiwalay na domain o subdomain. Ini-install ng tindahan ang WooCommerce nang hindi pinapagana ang pagbabayad. [📷](../GALERIA.md#wordpress)

**[I-download · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Mga file · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Subukan nang libre** · Pansamantalang pagsubok sa browser nang walang domain o server. Gumamit ng halimbawang data at i-export bago isara o i-refresh.

**Gamitin ang server ko** · Website / Blog · 1 GiB · Tindahan · 2 GiB. Ihanda ang VM nang isang beses sa SSH. Tantiya ang memorya. Suriin ang gastos bago magdagdag ng mga resource.

### Static na site · 0.6.0

> **Gumana ang OceanoHub sa 208 MiB lang na RAM**
>
> Sa isang Debian 12 na virtual machine na walang swap, nakatugon ang bersyong 0.6.0 sa 360 kahilingan sa HTTP. Sa bawat isa sa anim na pagsubok, naglathala ito ng pahinang 1 MiB at ibinalik ang nakaraang bersyon. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Gabay sa pag-install](../cloud/fil.md) · [Demo](https://oceanohub.com/apps/oceanohub-community/demo/) · [Tagaplano ng VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Paghahambing ng mga panel sa web hosting

| Panel | Lisensya | RAM ng server | Karaniwang gamit |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Libre · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Isang static na site na puwedeng ibalik sa dating bersyon |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | May bayad | 2 GB (Ubuntu) | Isang account na may email at mga database |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | May bayad | 1 GB + 1 GB swap (Linux) | Hanggang 10 domain |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Libre o Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Libre | 1 GB (walang SpamAssassin + ClamAV) | DNS, email at mga backup |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Libre | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Libre sa sariling server | 2 GB (inirerekomenda) | Pag-deploy gamit ang Git at pamamahala ng mga container |

208 MiB ang pinakamaliit na RAM ng mga virtual machine na pumasa sa pagsubok. Maaaring kailanganin ng mas malaking RAM sa aktuwal na paggamit. Ang iba pang bilang ay mga kinakailangan o rekomendasyon ng mga provider. [Paraan ng pagsubok at mga sanggunian](../COMPARE.md)

Ang OceanoHub Community ang libre at open source na edisyong Lite ng [OceanoHub](https://oceanohub.com/). Nananatiling pribado ang code ng buong bersyon. Maaari mong pagbutihin ang edisyong ito na nakasulat sa Rust at [magmungkahi ng mga pagbabago](../../CONTRIBUTING.md).
