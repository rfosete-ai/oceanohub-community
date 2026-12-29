# OceanoHub Community · Русский

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Планировщик ВМ](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Снимки экрана](../GALERIA.md) · [MIT](../../LICENSE) · [Офлайн-калькулятор](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Скачать Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Установить](../WORDPRESS.md) · [Файлы · SFTP](../FILES.md)

Сайт / Блог · 1 GiB · Магазин · 2 GiB. Один раз подготовьте ВМ через SSH. Объём памяти указан ориентировочно. Уточните стоимость перед добавлением ресурсов.

OceanoHub Community — бесплатная версия Lite проекта [OceanoHub](https://oceanohub.com/) с открытым исходным кодом. Код полной версии остаётся закрытым. Вы можете улучшить эту версию на Rust и [предложить изменения](../../CONTRIBUTING.md).

## Статический сайт на небольшой облачной ВМ

Выберите одного провайдера. На ВМ один администратор управляет одним сайтом и хранит до 24 версий. Панель доступна с вашего компьютера через SSH-туннель. При его закрытии служба продолжает работать.

> Программа бесплатна по лицензии MIT. У пробных кредитов есть срок действия. Проверьте расход всего аккаунта и тарифы на диски, IP и трафик. Оповещение о бюджете само по себе не ограничивает расходы.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Для E2 рекомендуем Google. Зарегистрируйтесь, создайте проект с платёжным аккаунтом и включите Compute Engine и IAP. Выберите одну ВМ в us-central1, us-east1 или us-west1 без внешнего IPv4, NAT и балансировщика. Разрешите TCP 22 для этой ВМ только из 35.235.240.0/20. Предоставьте администратору права на туннель IAP и SSH. После пробного периода нужен активный платёжный аккаунт. Общая месячная квота покрывает время работы одной ВМ, 30 ГБ·мес стандартного диска и 1 ГБ исходящего трафика из Северной Америки в допустимые регионы, кроме Китая и Австралии.

[Бесплатные квоты · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Для Arm зарегистрируйтесь в Oracle, выберите домашний регион и подходящий бесплатный образ Ubuntu, добавьте открытый ключ SSH. Для прямого SSH проверьте цену публичного IP и откройте TCP 22 только для своего адреса. Общая месячная квота A1 соответствует максимум 2 OCPU и 12 ГБ ОЗУ. Загрузочные и блочные тома делят 200 ГБ.

E2 Micro в Oracle бывает доступна только в одном домене доступности. При нехватке ресурсов A1 оставьте автоматический выбор домена отказа, попробуйте меньшую ВМ, другой разрешённый домен доступности домашнего региона или подождите. PAYG может изменить лимиты и поддержку, но не гарантирует ресурсы и допускает списания.

[Бесплатные квоты · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Подготовьте пакет на компьютере

Распакуйте ZIP и откройте терминал в каталоге с `Cargo.toml`. Выполняйте по одной команде только для своего провайдера. В Windows можно использовать `py`. Сохраните выведенный SHA-256. В пакет входит OceanoHub Lite (Rust).

[Скачать ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Замените `PROJECT_ID`, `VM` и `ZONE` идентификатором проекта, именем ВМ и зоной. В Oracle укажите вместо `KEY` путь к закрытому ключу SSH, вместо `HOST` — IP сервера.

**[Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install) · x86_64**

```sh
gcloud init
python3 deploy/prepare.py --arch x64
gcloud compute scp oceanohub-community-0.7.0-linux-x64.tar.gz VM:~/oh-community-0.7.0.tar.gz --project=PROJECT_ID --zone=ZONE --tunnel-through-iap
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap
```

**Oracle Cloud · aarch64**

```sh
python3 deploy/prepare.py --arch arm64
scp -i "KEY" oceanohub-community-0.7.0-linux-arm64.tar.gz ubuntu@HOST:~/oh-community-0.7.0.tar.gz
ssh -i "KEY" ubuntu@HOST
```

## 2. Установите на ВМ

В сеансе SSH проверьте архитектуру и переданный файл.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Если SHA-256 отличается от значения на компьютере, остановитесь. Если совпадает, установите в новый каталог и проверьте наличие **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Откройте закрытую панель

Во втором терминале на компьютере оставьте соответствующий туннель открытым. Не открывайте порты 3420 и 8080 в интернет. Ссылки ниже ведут на ВМ через SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Открыть сайт](http://127.0.0.1:8080)

## 4. Публикация и откат

В приватном терминале SSH получите ключ записи командой `sudo cat /var/lib/oceanohub/admin.key`. Задайте имя версии, выберите папку публичных файлов с `index.html` в корне и подтвердите ключом. Не загружайте секреты. Лимит версии — 1 000 файлов и 8 MiB. Включите `inicio`, чтобы вернуть пример.

| Português (Brasil) | Русский |
| --- | --- |
| Nova publicação | Новая публикация |
| Abrir site | Открыть сайт |
| Ativar | Активировать |
| Domínio e HTTPS | Домен и HTTPS |
| Planejador de VM | Планировщик ВМ |
| Idioma | Язык |
| Automático | Автоматически |

<a id="https"></a>

## 5. Доступ по HTTPS

Для посетителей нужен публичный маршрут. Проверьте тарифы, направьте DNS на публичный адрес, откройте для сайта только TCP 80 и 443 и установите Caddy. Замените `site.example.org` в Caddyfile своим доменом. Панель оставьте за SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Перед обновлением сохраните закрытую копию `/var/lib/oceanohub`. Завершив работу, проверьте диски, зарезервированные IP и счета. После остановки ВМ за часть ресурсов всё ещё может взиматься плата.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
