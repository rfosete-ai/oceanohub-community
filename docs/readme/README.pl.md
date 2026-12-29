<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Polski

**[WordPress · 0.7.1 · Strona · Blog · Sklep](../WORDPRESS.md)** · Użyj osobnej domeny lub subdomeny. Sklep instaluje WooCommerce bez włączania płatności. [📷](../GALERIA.md#wordpress)

**[Pobierz · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Pliki · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Wypróbuj za darmo** · Tymczasowy test w przeglądarce bez domeny i serwera. Użyj przykładowych danych i wyeksportuj je przed zamknięciem lub odświeżeniem.

**Użyj mojego serwera** · Strona / Blog · 1 GiB · Sklep · 2 GiB. Przygotuj maszynę raz przez SSH. Pamięć jest szacunkowa. Sprawdź koszty przed dodaniem zasobów.

### Witryna statyczna · 0.6.0

> **OceanoHub działał z zaledwie 208 MiB RAM**
>
> Na maszynie wirtualnej z Debianem 12 bez przestrzeni wymiany wersja 0.6.0 obsłużyła 360 żądań HTTP. W każdym z sześciu cykli opublikowała stronę o rozmiarze 1 MiB i przywróciła poprzednią wersję. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Instrukcja instalacji](../cloud/pl.md) · [Demo](https://oceanohub.com/apps/oceanohub-community/demo/) · [Planer maszyn VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Porównanie paneli hostingowych

| Panel | Licencja | RAM serwera | Zastosowanie |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Bezpłatny · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Jedna statyczna witryna z przywracaniem wersji |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Płatny | 2 GB (Ubuntu) | Jedno konto z pocztą i bazami danych |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Płatny | 1 GB + 1 GB swap (Linux) | Do 10 domen |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Bezpłatny lub Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Bezpłatny | 1 GB (bez SpamAssassin + ClamAV) | DNS, poczta i kopie zapasowe |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Bezpłatny | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Bezpłatny na własnym serwerze | 2 GB (zalecane) | Wdrażanie przez Git i obsługa kontenerów |

208 MiB to najmniejsza ilość pamięci RAM, przy której maszyna wirtualna przeszła test. W środowisku produkcyjnym może być potrzebne więcej pamięci. Pozostałe wartości to wymagania lub zalecenia dostawców. [Metoda testowania i źródła](../COMPARE.md)

OceanoHub Community to bezpłatna edycja Lite projektu [OceanoHub](https://oceanohub.com/) z otwartym kodem źródłowym. Kod pełnej wersji pozostaje prywatny. Możesz ulepszać tę edycję napisaną w Rust i [zgłaszać zmiany](../../CONTRIBUTING.md).
