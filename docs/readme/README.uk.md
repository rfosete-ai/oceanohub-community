# OceanoHub Community · Українська

> **OceanoHub працював лише з 208 MiB оперативної пам’яті**
>
> На віртуальній машині з Debian 12 без підкачування версія 0.6.0 обробила 360 HTTP-запитів. У кожному із шести циклів вона публікувала сторінку розміром 1 MiB і відновлювала попередню версію. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Посібник зі встановлення](../cloud/uk.md) · [Демонстрація](https://oceanohub.com/apps/oceanohub-community/demo/) · [Планувальник ВМ](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · Сайт · Блог · Магазин](../WORDPRESS.md)** · Використовуйте окремий домен або піддомен. Для магазину встановлюється WooCommerce без увімкнення платежів. [📷](../GALERIA.md#wordpress)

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
