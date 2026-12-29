# OceanoHub Community · Українська

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Планувальник ВМ](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Знімки екрана](../GALERIA.md) · [MIT](../../LICENSE) · [Офлайн-калькулятор](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Завантажити Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Установити](../WORDPRESS.md) · [Файли · SFTP](../FILES.md)

Сайт / Блог · 1 GiB · Магазин · 2 GiB. Один раз підготуйте ВМ через SSH. Обсяг пам’яті орієнтовний. Перевірте вартість перед додаванням ресурсів.

OceanoHub Community — безкоштовна версія Lite проєкту [OceanoHub](https://oceanohub.com/) з відкритим кодом. Код повної версії залишається закритим. Ви можете вдосконалити цю версію на Rust і [запропонувати зміни](../../CONTRIBUTING.md).

## Статичний сайт на невеликій хмарній ВМ

Виберіть одного постачальника. На ВМ один адміністратор керує одним сайтом і зберігає до 24 версій. Приватна панель доступна з вашого комп’ютера через тунель SSH. Коли ви закриєте тунель, служба й далі працюватиме.

> Програма безплатна за ліцензією MIT. Пробні кредити мають строк дії. Перевірте споживання всього облікового запису й тарифи на диски, IP-адреси та трафік. Сповіщення про бюджет саме по собі не зупиняє витрат.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Для E2 радимо Google. Зареєструйтеся, під’єднайте до проєкту платіжний обліковий запис і ввімкніть Compute Engine та IAP. Виберіть одну ВМ в us-central1, us-east1 чи us-west1 без зовнішньої IPv4, NAT і балансувальника. Дозвольте TCP 22 для цієї ВМ лише з 35.235.240.0/20 і надайте права на тунель IAP та SSH. Після пробного періоду потрібен активний платіжний обліковий запис. Спільна місячна квота охоплює години однієї ВМ, 30 ГБ·міс стандартного диска й 1 ГБ вихідного трафіку з Північної Америки до дозволених регіонів, крім Китаю й Австралії.

[Безплатні квоти · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Для Arm зареєструйтеся в Oracle, виберіть основний регіон, відповідний безплатний образ Ubuntu й додайте відкритий ключ SSH. Для прямого доступу перевірте вартість публічної IP-адреси та дозвольте TCP 22 лише зі своєї адреси. Спільна місячна квота A1 відповідає максимум 2 OCPU і 12 ГБ оперативної пам’яті. Завантажувальні та блокові томи разом мають 200 ГБ.

Oracle може пропонувати E2 Micro лише в одному домені доступності. Якщо бракує ресурсів A1, залиште автоматичний вибір домену відмови, спробуйте меншу ВМ, інший доступний домен в основному регіоні або зачекайте. PAYG може змінити ліміти й підтримку, але не гарантує ресурсів і допускає списання коштів.

[Безплатні квоти · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Підготуйте пакет на комп’ютері

Розпакуйте ZIP і відкрийте термінал у теці з `Cargo.toml`. Виконуйте по одній команді лише для свого постачальника. У Windows можна використати `py`. Збережіть значення SHA-256. Пакет містить OceanoHub Lite (Rust).

[Завантажити ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Замініть `PROJECT_ID`, `VM`, `ZONE` ідентифікатором проєкту, назвою ВМ і зоною. Для Oracle вкажіть замість `KEY` шлях до приватного ключа SSH, замість `HOST` — IP-адресу сервера.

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

## 2. Установіть на ВМ

У сеансі SSH перевірте архітектуру й отриманий файл.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Якщо SHA-256 відрізняється від значення на комп’ютері, зупиніться. Якщо збігається, установіть у нову теку й перевірте, чи з’явилося **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Відкрийте приватну панель

Залиште відповідний тунель відкритим у другому терміналі комп’ютера. Не відкривайте порти 3420 і 8080 для інтернету. Посилання нижче ведуть на ВМ через SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Відкрити сайт](http://127.0.0.1:8080)

## 4. Опублікуйте або відновіть версію

Отримайте ключ у приватному терміналі SSH командою `sudo cat /var/lib/oceanohub/admin.key`. У панелі назвіть версію, виберіть теку публічних файлів із `index.html` у корені й підтвердьте ключем. Не передавайте секретів. Ліміт версії — 1 000 файлів і 8 MiB. Активуйте `inicio` для повернення до прикладу.

| Português (Brasil) | Українська |
| --- | --- |
| Nova publicação | Нова публікація |
| Abrir site | Відкрити сайт |
| Ativar | Активувати |
| Domínio e HTTPS | Домен і HTTPS |
| Planejador de VM | Планувальник ВМ |
| Idioma | Мова |
| Automático | Автоматично |

<a id="https"></a>

## 5. Налаштуйте HTTPS

Відвідувачам потрібен публічний маршрут. Перевірте тарифи, спрямуйте DNS на публічну адресу, відкрийте для сайту лише TCP 80 і 443 та встановіть Caddy. Замініть `site.example.org` у Caddyfile своїм доменом. Залиште панель за SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Перед оновленням збережіть приватну копію `/var/lib/oceanohub`. Наприкінці перевірте диски, зарезервовані IP-адреси й рахунки. Після зупинки ВМ окремі ресурси можуть залишатися платними.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
