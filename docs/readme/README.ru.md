# OceanoHub Community · Русский

> **OceanoHub работал всего с 208 MiB оперативной памяти**
>
> На виртуальной машине с Debian 12 без подкачки версия 0.6.0 обработала 360 HTTP-запросов. В каждом из шести циклов она публиковала страницу размером 1 MiB и восстанавливала предыдущую версию. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Руководство по установке](../cloud/ru.md) · [Демо](https://oceanohub.com/apps/oceanohub-community/demo/) · [Планировщик ВМ](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · Сайт · Блог · Магазин](../WORDPRESS.md)** · Используйте отдельный домен или поддомен. Для магазина устанавливается WooCommerce без подключения платежей. [📷](../GALERIA.md#wordpress)

## Сравнение панелей управления хостингом

| Панель | Лицензия | ОЗУ сервера | Назначение |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Бесплатно · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Один статический сайт с восстановлением версий |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Платно | 2 GB (Ubuntu) | Одна учётная запись с почтой и базами данных |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Платно | 1 GB + 1 GB swap (Linux) | До 10 доменов |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Бесплатно или Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Бесплатно | 1 GB (без SpamAssassin + ClamAV) | DNS, почта и резервное копирование |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Бесплатно | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Бесплатно на своём сервере | 2 GB (рекомендуется) | Развёртывание через Git и управление контейнерами |

208 MiB — наименьший объём памяти, с которым виртуальная машина прошла тест. В рабочей среде может потребоваться больше. Остальные значения взяты из требований или рекомендаций поставщиков. [Методика тестирования и источники](../COMPARE.md)

OceanoHub Community — бесплатная версия Lite проекта [OceanoHub](https://oceanohub.com/) с открытым исходным кодом. Код полной версии остаётся закрытым. Вы можете улучшить эту версию на Rust и [предложить изменения](../../CONTRIBUTING.md).
