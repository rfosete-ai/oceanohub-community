<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Italiano

**[WordPress · 0.7.1 · Sito web · Blog · Negozio](../WORDPRESS.md)** · Usa un altro dominio o sottodominio. Il negozio installa WooCommerce senza attivare i pagamenti. [📷](../GALERIA.md#wordpress)

**[Scarica · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [File · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Prova gratis** · Prova temporanea nel browser senza dominio o server. Usa dati di esempio ed esporta prima di chiudere o ricaricare.

**Usa il mio server** · Sito web / Blog · 1 GiB · Negozio · 2 GiB. Prepara la VM una sola volta via SSH. La memoria indicata è una stima. Controlla i costi prima di aggiungere risorse.

### Sito statico · 0.6.0

> **OceanoHub ha funzionato con soli 208 MiB di RAM**
>
> Su una macchina virtuale Debian 12 senza swap, la versione 0.6.0 ha gestito 360 richieste HTTP. In ciascuno dei sei cicli ha pubblicato una pagina da 1 MiB e ripristinato la versione precedente. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Guida all’installazione](../cloud/it.md) · [Demo](https://oceanohub.com/apps/oceanohub-community/demo/) · [Pianificatore VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Confronto tra pannelli di hosting

| Pannello | Licenza | RAM del server | Uso tipico |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Gratuito · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Un sito statico con ripristino delle versioni |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | A pagamento | 2 GB (Ubuntu) | Un account con posta e database |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | A pagamento | 1 GB + 1 GB swap (Linux) | Fino a 10 domini |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Gratuito o Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Gratuito | 1 GB (senza SpamAssassin + ClamAV) | DNS, posta e backup |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Gratuito | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Gratuito su server proprio | 2 GB (consigliati) | Distribuzione tramite Git e container |

208 MiB è la quantità di RAM più bassa con cui la macchina virtuale ha superato il test. In produzione può servire più memoria. Gli altri valori sono requisiti o raccomandazioni dei fornitori. [Metodo di prova e fonti](../COMPARE.md)

OceanoHub Community è l’edizione Lite gratuita e open source di [OceanoHub](https://oceanohub.com/). La versione completa rimane privata. Puoi migliorare questa edizione in Rust e [proporre modifiche](../../CONTRIBUTING.md).
