# OceanoHub Community · اردو

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM منصوبہ ساز](https://oceanohub.com/apps/oceanohub-community/planejador/) · [تصاویر](../GALERIA.md) · [MIT](../../LICENSE) · [آف لائن منصوبہ ساز](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · ڈاؤن لوڈ Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [انسٹال کریں](../WORDPRESS.md) · [فائلیں · SFTP](../FILES.md)

ویب سائٹ / بلاگ · 1 GiB · دکان · 2 GiB. ایک بار SSH سے VM تیار کریں۔ میموری کا تخمینہ دیا گیا ہے۔ وسائل بڑھانے سے پہلے خرچ دیکھیں۔

OceanoHub Community، [OceanoHub](https://oceanohub.com/) کا مفت اور اوپن سورس Lite ایڈیشن ہے۔ مکمل ورژن کا کوڈ نجی ہے۔ آپ Rust میں بنے اس ایڈیشن کو بہتر بنا سکتے ہیں اور [اپنی تبدیلیاں بھیج سکتے ہیں](../../CONTRIBUTING.md)۔

## چھوٹی کلاؤڈ مشین پر جامد ویب سائٹ چلائیں

ایک فراہم کنندہ منتخب کریں۔ ایک منتظم ایک مشین پر ایک سائٹ کے 24 نسخے رکھ سکتا ہے۔ اپنے کمپیوٹر سے SSH سرنگ کے ذریعے نجی پینل کھولیں۔ سرنگ بند کرنے پر بھی سروس چلتی رہتی ہے۔

> MIT لائسنس کا سافٹ ویئر مفت ہے۔ آزمائشی کریڈٹ ختم ہو جاتے ہیں۔ پورے اکاؤنٹ کا استعمال اور ڈسک، IP اور ٹریفک کی قیمتیں دیکھیں۔ صرف بجٹ کا انتباہ خرچ نہیں روکتا۔

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2 کے لیے Google بہتر انتخاب ہے۔ اندراج کر کے بلنگ والا پروجیکٹ بنائیں اور Compute Engine اور IAP فعال کریں۔ us-central1، us-east1 یا us-west1 میں ایک مشین لیں۔ بیرونی IPv4، NAT اور لوڈ بیلنسر بند رکھیں۔ صرف 35.235.240.0/20 سے اس مشین پر TCP 22 کی اجازت دیں۔ منتظم کو IAP سرنگ اور SSH کی اجازت دیں۔ آزمائش کے بعد بلنگ اکاؤنٹ فعال ہونا چاہیے۔ مشترکہ ماہانہ حد میں ایک مشین کے گھنٹے، 30 GB ماہانہ معیاری ڈسک اور شمالی امریکا سے چین اور آسٹریلیا کے علاوہ اہل مقامات کو 1 GB ڈیٹا بھیجنا شامل ہے۔

[مفت حدود · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm کے لیے Oracle پر اندراج کریں، مرکزی خطہ اور اہل Ubuntu امیج منتخب کریں اور SSH کی عوامی کلید شامل کریں۔ براہ راست SSH کے لیے عوامی IP کی قیمت دیکھیں اور TCP 22 کو اپنے IP تک محدود رکھیں۔ پورے اکاؤنٹ کی A1 کی ماہانہ حد زیادہ سے زیادہ 2 OCPU اور 12 GB RAM کے برابر ہے۔ بوٹ اور بلاک والیوم کے لیے مجموعی طور پر 200 GB ہیں۔

Oracle کی E2 Micro صرف ایک دستیابی ڈومین تک محدود ہو سکتی ہے۔ A1 میں گنجائش نہ ہو تو فالٹ ڈومین کا انتخاب خودکار رکھیں، چھوٹی مشین یا مرکزی خطے کا دوسرا اہل ڈومین آزمائیں یا انتظار کریں۔ PAYG سے حدیں اور مدد بدل سکتی ہیں مگر گنجائش کی ضمانت نہیں ملتی اور خرچ ہو سکتا ہے۔

[مفت حدود · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. کمپیوٹر پر پیکیج تیار کریں

ZIP کھول کر `Cargo.toml` والے فولڈر میں ٹرمینل کھولیں۔ صرف اپنے فراہم کنندہ کی کمانڈز ایک ایک کر کے چلائیں۔ Windows پر `py` استعمال کر سکتے ہیں۔ ظاہر ہونے والی SHA-256 قدر محفوظ کریں۔ پیکیج میں OceanoHub Lite (Rust) شامل ہے۔

[ZIP ڈاؤن لوڈ کریں · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

`PROJECT_ID`، `VM` اور `ZONE` کی جگہ پروجیکٹ کی شناخت، مشین کا نام اور زون لکھیں۔ Oracle کے لیے `KEY` کی جگہ نجی SSH کلید کا راستہ اور `HOST` کی جگہ سرور کا IP دیں۔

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

## 2. مشین پر نصب کریں

SSH سیشن میں فن تعمیر اور منتقل شدہ فائل دیکھیں۔

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

کمپیوٹر کی SHA-256 قدر مختلف ہو تو رک جائیں۔ اگر یکساں ہو تو نئی ڈائریکٹری میں نصب کریں اور **OK** دیکھیں۔

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. نجی پینل کھولیں

کمپیوٹر کے دوسرے ٹرمینل میں متعلقہ سرنگ کھلی رکھیں۔ 3420 اور 8080 پورٹ انٹرنیٹ پر نہ کھولیں۔ نیچے دیے گئے روابط SSH سے مشین تک پہنچتے ہیں۔

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [سائٹ کھولیں](http://127.0.0.1:8080)

## 4. شائع اور بحال کریں

نجی SSH ٹرمینل میں `sudo cat /var/lib/oceanohub/admin.key` سے کلید لیں۔ پینل میں نسخے کو نام دیں اور ایسی عوامی فائلوں کا فولڈر منتخب کریں جس کی جڑ میں `index.html` ہو۔ کلید سے تصدیق کریں۔ خفیہ معلومات اپ لوڈ نہ کریں۔ ہر نسخے کی حد 1,000 فائلیں اور 8 MiB ہے۔ مثال بحال کرنے کے لیے `inicio` فعال کریں۔

| Português (Brasil) | اردو |
| --- | --- |
| Nova publicação | نئی ریلیز |
| Abrir site | سائٹ کھولیں |
| Ativar | فعال کریں |
| Domínio e HTTPS | ڈومین اور HTTPS |
| Planejador de VM | VM منصوبہ ساز |
| Idioma | زبان |
| Automático | خودکار |

<a id="https"></a>

## 5. HTTPS پر سائٹ دکھائیں

زائرین کے لیے عوامی راستے کی قیمت دیکھیں۔ DNS کو عوامی پتے پر بھیجیں، سائٹ کے لیے صرف TCP 80 اور 443 کھولیں اور Caddy نصب کریں۔ Caddyfile میں `site.example.org` کی جگہ اپنا ڈومین دیں۔ پینل کو SSH کے پیچھے رکھیں۔

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

تازہ کاری سے پہلے `/var/lib/oceanohub` کی نجی نقل رکھیں۔ کام کے بعد ڈسک، محفوظ IP اور بل دیکھیں۔ مشین روکنے پر بھی کچھ وسائل کی قیمت لگ سکتی ہے۔

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
