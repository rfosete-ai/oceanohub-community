# OceanoHub Community · فارسی

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [برنامه‌ریز ماشین مجازی](https://oceanohub.com/apps/oceanohub-community/planejador/) · [تصاویر](../GALERIA.md) · [MIT](../../LICENSE) · [برنامه‌ریز آفلاین](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · دانلود Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [نصب](../WORDPRESS.md) · [فایل‌ها · SFTP](../FILES.md)

وب‌سایت / وبلاگ · 1 GiB · فروشگاه · 2 GiB. ماشین مجازی را یک بار با SSH آماده کنید. مقدار حافظه تخمینی است. پیش از افزایش منابع هزینه را بررسی کنید.

OceanoHub Community نسخهٔ رایگان و متن‌باز Lite از [OceanoHub](https://oceanohub.com/) است. کد نسخهٔ کامل خصوصی می‌ماند. می‌توانید این نسخه را که با Rust نوشته شده بهبود دهید و [تغییرات خود را پیشنهاد کنید](../../CONTRIBUTING.md).

## میزبانی سایت ایستا روی یک ماشین مجازی کوچک در فضای ابری

یک ارائه‌دهنده انتخاب کنید. یک مدیر می‌تواند یک سایت و حداکثر ۲۴ نسخه را روی هر ماشین نگه دارد. از رایانهٔ خود با تونل SSH به پنل خصوصی وصل شوید. پس از بستن تونل، سرویس به کار خود ادامه می‌دهد.

> این نرم‌افزار با مجوز MIT رایگان است. اعتبار آزمایشی منقضی می‌شود. مصرف کل حساب و تعرفهٔ دیسک، IP و ترافیک را بررسی کنید. هشدار بودجه به‌تنهایی جلوی هزینه را نمی‌گیرد.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

برای E2 پیشنهاد ما Google است. نام‌نویسی کنید، پروژه‌ای با صورت‌حساب فعال بسازید و Compute Engine و IAP را فعال کنید. یک ماشین در us-central1، us-east1 یا us-west1 بدون IPv4 خارجی، NAT و توزیع‌کنندهٔ بار انتخاب کنید. تنها از 35.235.240.0/20 به TCP 22 این ماشین اجازهٔ اتصال دهید. دسترسی تونل IAP و SSH را به مدیر بدهید. پس از دورهٔ آزمایشی حساب پرداخت فعال لازم است. سهمیهٔ ماهانهٔ مشترک شامل ساعات یک ماشین، ۳۰ گیگابایت‌ماه دیسک استاندارد و ۱ گیگابایت خروجی از آمریکای شمالی به مقصدهای مجاز به‌جز چین و استرالیاست.

[سهمیه‌های رایگان · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

برای Arm در Oracle ثبت‌نام و منطقهٔ اصلی را انتخاب کنید. از تصویر واجد شرایط Ubuntu و کلید عمومی SSH استفاده کنید. برای اتصال مستقیم، هزینهٔ IP عمومی را بررسی و TCP 22 را به IP خود محدود کنید. سهمیهٔ ماهانهٔ A1 در کل حساب معادل حداکثر ۲ OCPU و ۱۲ گیگابایت حافظه است. دیسک‌های راه‌اندازی و بلوکی در مجموع ۲۰۰ گیگابایت سهمیه دارند.

E2 Micro در Oracle ممکن است به یک دامنهٔ دسترس‌پذیری محدود باشد. اگر A1 ظرفیت ندارد، انتخاب دامنهٔ خطا را خودکار بگذارید، اندازه‌ای کوچک‌تر یا دامنهٔ مجاز دیگری در منطقهٔ اصلی را امتحان کنید یا منتظر بمانید. PAYG ممکن است محدودیت‌ها و پشتیبانی را تغییر دهد، اما ظرفیت را تضمین نمی‌کند و ممکن است هزینه داشته باشد.

[سهمیه‌های رایگان · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. آماده‌سازی روی رایانه

فایل ZIP را باز کنید و در پوشهٔ `Cargo.toml` یک پایانه باز کنید. فقط فرمان‌های ارائه‌دهندهٔ خود را به‌ترتیب اجرا کنید. در ویندوز می‌توانید از `py` استفاده کنید. مقدار SHA-256 را نگه دارید. بسته شامل OceanoHub Lite (Rust) است.

[دریافت ZIP · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

به جای `PROJECT_ID`، `VM` و `ZONE` شناسهٔ پروژه، نام ماشین و ناحیه را بنویسید. برای Oracle مسیر کلید خصوصی SSH را به جای `KEY` و IP سرور را به جای `HOST` بگذارید.

**[Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install) · x86_64**

```sh
gcloud init
python3 deploy/prepare.py --arch x64
gcloud compute scp oceanohub-community-0.7.1-linux-x64.tar.gz VM:~/oh-community-0.7.1.tar.gz --project=PROJECT_ID --zone=ZONE --tunnel-through-iap
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap
```

**Oracle Cloud · aarch64**

```sh
python3 deploy/prepare.py --arch arm64
scp -i "KEY" oceanohub-community-0.7.1-linux-arm64.tar.gz ubuntu@HOST:~/oh-community-0.7.1.tar.gz
ssh -i "KEY" ubuntu@HOST
```

## 2. نصب روی ماشین مجازی

در نشست SSH معماری و فایل دریافتی را بررسی کنید.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

اگر SHA-256 با مقدار روی رایانه متفاوت است ادامه ندهید. اگر برابر است، در پوشهٔ تازه نصب کنید و پیام **OK** را بررسی کنید.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. ورود به پنل خصوصی

در پایانهٔ دوم روی رایانه تونل مناسب را باز نگه دارید. درگاه‌های 3420 و 8080 را به اینترنت باز نکنید. پیوندهای زیر از طریق SSH به ماشین می‌رسند.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [باز کردن سایت](http://127.0.0.1:8080)

## 4. انتشار و بازگردانی

در پایانهٔ خصوصی SSH کلید نوشتن را با `sudo cat /var/lib/oceanohub/admin.key` بخوانید. نسخه را نام‌گذاری کنید و پوشهٔ عمومی دارای `index.html` در ریشه را با کلید تأیید کنید. اطلاعات محرمانه بارگذاری نکنید. هر نسخه حداکثر ۱۰۰۰ فایل و 8 MiB دارد. برای بازگشت به نمونه `inicio` را فعال کنید.

| Português (Brasil) | فارسی |
| --- | --- |
| Nova publicação | انتشار نسخه جدید |
| Abrir site | باز کردن سایت |
| Ativar | فعال‌سازی |
| Domínio e HTTPS | دامنه و HTTPS |
| Planejador de VM | برنامه‌ریز ماشین مجازی |
| Idioma | زبان |
| Automático | خودکار |

<a id="https"></a>

## 5. ارائهٔ سایت با HTTPS

هزینهٔ مسیر عمومی را بررسی کنید. DNS را به نشانی عمومی هدایت کنید، فقط TCP 80 و 443 را برای سایت باز کنید و Caddy را نصب کنید. در Caddyfile دامنهٔ خود را جایگزین `site.example.org` کنید. دسترسی پنل را به SSH محدود کنید.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

پیش از به‌روزرسانی یک نسخهٔ خصوصی از `/var/lib/oceanohub` نگه دارید. در پایان دیسک‌ها، IPهای رزروشده و صورت‌حساب را بررسی کنید. با توقف ماشین ممکن است هزینهٔ برخی منابع ادامه یابد.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
