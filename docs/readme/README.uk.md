<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Українська

**[WordPress · 0.7.1 · Сайт · Блог · Магазин](../WORDPRESS.md)** · Використовуйте окремий домен або піддомен. Для магазину встановлюється WooCommerce без увімкнення платежів. [📷](../GALERIA.md#wordpress)

**[Завантажити · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Файли · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Спробувати безкоштовно** · Тимчасовий тест у браузері без домену чи сервера. Використовуйте тестові дані та експортуйте їх до закриття чи оновлення.

**Використати свій сервер** · Сайт / Блог · 1 GiB · Магазин · 2 GiB. Один раз підготуйте ВМ через SSH. Обсяг пам’яті орієнтовний. Перевірте вартість перед додаванням ресурсів.

### Статичний сайт · 0.6.0

> **OceanoHub працював лише з 208 MiB оперативної пам’яті**
>
> На віртуальній машині з Debian 12 без підкачування версія 0.6.0 обробила 360 HTTP-запитів. У кожному із шести циклів вона публікувала сторінку розміром 1 MiB і відновлювала попередню версію. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Посібник зі встановлення](../cloud/uk.md) · [Демонстрація](https://oceanohub.com/apps/oceanohub-community/demo/) · [Планувальник ВМ](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Порівняння панелей керування хостингом

| Панель | Ліцензія | Оперативна пам’ять сервера | Призначення |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Безкоштовно · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Один статичний сайт із відновленням версій |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Платно | 2 GB (Ubuntu) | Один обліковий запис із поштою та базами даних |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Платно | 1 GB + 1 GB swap (Linux) | До 10 доменів |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Безкоштовно або Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Безкоштовно | 1 GB (без SpamAssassin + ClamAV) | DNS, пошта й резервні копії |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Безкоштовно | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Безкоштовно на власному сервері | 2 GB (рекомендовано) | Розгортання через Git і керування контейнерами |

208 MiB — найменший обсяг пам’яті, з яким віртуальна машина пройшла тест. У робочому середовищі може знадобитися більше. Інші значення взято з вимог або рекомендацій постачальників. [Методика тестування та джерела](../COMPARE.md)

OceanoHub Community — безкоштовна версія Lite проєкту [OceanoHub](https://oceanohub.com/) з відкритим кодом. Код повної версії залишається закритим. Ви можете вдосконалити цю версію на Rust і [запропонувати зміни](../../CONTRIBUTING.md).
