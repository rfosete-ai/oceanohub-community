<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Türkçe

**[WordPress · 0.7.1 · Web sitesi · Blog · Mağaza](../WORDPRESS.md)** · Ayrı bir alan adı veya alt alan adı kullanın. Mağaza, ödemeleri etkinleştirmeden WooCommerce kurar. [📷](../GALERIA.md#wordpress)

**[İndir · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Dosyalar · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Ücretsiz dene** · Alan adı veya sunucu olmadan tarayıcıda geçici deneme. Örnek veri kullanın ve kapatmadan veya yenilemeden önce dışa aktarın.

**Sunucumu kullan** · Web sitesi / Blog · 1 GiB · Mağaza · 2 GiB. Sanal makineyi SSH üzerinden bir kez hazırlayın. Bellek değeri tahminidir. Kaynak eklemeden önce maliyeti kontrol edin.

### Statik site · 0.6.0

> **OceanoHub yalnızca 208 MiB RAM ile çalıştı**
>
> Takas alanı olmayan bir Debian 12 sanal makinesinde 0.6.0 sürümü 360 HTTP isteğini yanıtladı. Altı testin her birinde 1 MiB boyutunda bir sayfa yayımladı ve önceki sürüme döndü. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Kurulum kılavuzu](../cloud/tr.md) · [Demo](https://oceanohub.com/apps/oceanohub-community/demo/) · [Sanal makine planlayıcı](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Barındırma panellerinin karşılaştırması

| Panel | Lisans | Sunucu RAM’i | Kullanım alanı |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Ücretsiz · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Önceki sürüme dönebilen tek bir statik site |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Ücretli | 2 GB (Ubuntu) | E-posta ve veritabanları içeren tek hesap |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Ücretli | 1 GB + 1 GB swap (Linux) | En fazla 10 alan adı |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Ücretsiz veya Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Ücretsiz | 1 GB (SpamAssassin + ClamAV kapalı) | DNS, e-posta ve yedekleme |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Ücretsiz | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Kendi sunucunuzda ücretsiz | 2 GB (önerilen) | Git ile dağıtım ve konteyner yönetimi |

208 MiB, testi geçen sanal makinelerdeki en düşük RAM miktarıydı. Canlı ortamda daha fazla bellek gerekebilir. Diğer değerler sağlayıcıların gereksinim veya önerileridir. [Test yöntemi ve kaynaklar](../COMPARE.md)

OceanoHub Community, [OceanoHub](https://oceanohub.com/) projesinin ücretsiz ve açık kaynaklı Lite sürümüdür. Tam sürümün kaynak kodu gizlidir. Rust ile yazılan bu sürümü geliştirebilir ve [değişiklik önerebilirsiniz](../../CONTRIBUTING.md).
