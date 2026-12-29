<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Deutsch

**[WordPress · 0.7.1 · Website · Blog · Shop](../WORDPRESS.md)** · Verwenden Sie eine eigene Domain oder Subdomain. Der Shop installiert WooCommerce ohne Zahlungsaktivierung. [📷](../GALERIA.md#wordpress)

**[Herunterladen · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Dateien · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Kostenlos testen** · Temporärer Test im Browser ohne Domain oder Server. Nutze Beispieldaten und exportiere vor dem Schließen oder Neuladen.

**Eigenen Server nutzen** · Website / Blog · 1 GiB · Shop · 2 GiB. Bereiten Sie die VM einmal per SSH vor. Der Speicherbedarf ist geschätzt. Prüfen Sie vor einer Erweiterung die Kosten.

### Statische Website · 0.6.0

> **OceanoHub lief mit nur 208 MiB RAM**
>
> Auf einer Debian-12-VM ohne Swap verarbeitete Version 0.6.0 insgesamt 360 HTTP-Anfragen. In sechs Durchläufen veröffentlichte sie jeweils eine 1 MiB große Seite und stellte die vorherige Version wieder her. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Installationsanleitung](../cloud/de.md) · [Demo](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM-Planer](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Hosting-Panels im Vergleich

| Panel | Lizenz | Server-RAM | Einsatzgebiet |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Kostenlos · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Eine statische Website mit Versionswiederherstellung |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Kostenpflichtig | 2 GB (Ubuntu) | Ein Konto mit E-Mail und Datenbanken |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Kostenpflichtig | 1 GB + 1 GB swap (Linux) | Bis zu 10 Domains |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Kostenlos oder Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Kostenlos | 1 GB (ohne SpamAssassin + ClamAV) | DNS, E-Mail und Backups |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Kostenlos | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Kostenlos auf eigenem Server | 2 GB (empfohlen) | Bereitstellung per Git und Container |

208 MiB war die kleinste RAM-Ausstattung, mit der die VM den Test bestand. Im Produktivbetrieb kann mehr Speicher nötig sein. Die übrigen Werte sind Anforderungen oder Empfehlungen der Anbieter. [Testverfahren und Quellen](../COMPARE.md)

OceanoHub Community ist die kostenlose, quelloffene Lite-Ausgabe von [OceanoHub](https://oceanohub.com/). Die Vollversion bleibt privat. Sie können diese Rust-Ausgabe verbessern und [Änderungen einreichen](../../CONTRIBUTING.md).
