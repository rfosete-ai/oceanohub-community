<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Magyar

**[WordPress · 0.7.1 · Weboldal · Blog · Webáruház](../WORDPRESS.md)** · Használjon külön domaint vagy aldomaint. Az áruház fizetés aktiválása nélkül telepíti a WooCommerce-t. [📷](../GALERIA.md#wordpress)

**[Letöltés · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Fájlok · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Ingyenes próba** · Ideiglenes próba a böngészőben domain és szerver nélkül. Használj mintaadatokat, és zárás vagy frissítés előtt exportálj.

**Saját szerver használata** · Weboldal / Blog · 1 GiB · Webáruház · 2 GiB. Készítse elő a virtuális gépet egyszer SSH-n. A memóriaigény becslés. Bővítés előtt ellenőrizze a költségeket.

### Statikus webhely · 0.6.0

> **Az OceanoHub mindössze 208 MiB memóriával is működött**
>
> A 0.6.0-s verzió egy Debian 12-es virtuális gépen, cserehely nélkül 360 HTTP-kérést szolgált ki. Mind a hat tesztkörben közzétett egy 1 MiB méretű oldalt, majd visszaállította az előző verziót. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Telepítési útmutató](../cloud/hu.md) · [Bemutató](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM-tervező](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Tárhelykezelő panelek összehasonlítása

| Panel | Licenc | A szerver memóriája | Felhasználás |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Ingyenes · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Egy statikus webhely verzió-visszaállítással |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Fizetős | 2 GB (Ubuntu) | Egy fiók levelezéssel és adatbázisokkal |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Fizetős | 1 GB + 1 GB swap (Linux) | Legfeljebb 10 domain |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Ingyenes vagy Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Ingyenes | 1 GB (SpamAssassin + ClamAV kikapcsolva) | DNS, levelezés és biztonsági mentések |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Ingyenes | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Saját szerveren ingyenes | 2 GB (ajánlott) | Telepítés Gitből és konténerkezelés |

208 MiB volt a legkisebb memóriaméret, amellyel a virtuális gép teljesítette a tesztet. Éles üzemben több memória kellhet. A többi adat a szolgáltatók követelménye vagy ajánlása. [Tesztmódszer és források](../COMPARE.md)

Az OceanoHub Community az [OceanoHub](https://oceanohub.com/) ingyenes, nyílt forráskódú Lite kiadása. A teljes verzió forráskódja zárt marad. A Rust nyelven írt kiadást továbbfejlesztheti, és [módosításokat javasolhat](../../CONTRIBUTING.md).
