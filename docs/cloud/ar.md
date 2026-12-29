# OceanoHub Community · العربية

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [مخطط الآلة الافتراضية](https://oceanohub.com/apps/oceanohub-community/planejador/) · [صور الواجهة](../GALERIA.md) · [MIT](../../LICENSE) · [التخطيط دون اتصال](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · تنزيل Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [تثبيت](../WORDPRESS.md) · [الملفات · SFTP](../FILES.md)

موقع / مدونة · 1 GiB · متجر · 2 GiB. جهّز الجهاز الافتراضي مرة واحدة عبر SSH. الذاكرة المقدرة تقريبية. تحقّق من التكلفة قبل زيادة الموارد.

‏OceanoHub Community هو إصدار Lite المجاني ومفتوح المصدر من [OceanoHub](https://oceanohub.com/). تظل النسخة الكاملة خاصة. يمكنك تحسين هذا الإصدار المكتوب بلغة Rust و[اقتراح تغييراتك](../../CONTRIBUTING.md).

## استضافة موقع ثابت على خادم سحابي صغير

اختر مزوّدًا واحدًا. تدعم النسخة موقعًا واحدًا يديره شخص واحد وتحتفظ بما يصل إلى 24 إصدارًا. تصل إلى لوحة التحكم الخاصة عبر نفق SSH. تستمر الخدمة على الخادم عند إغلاق النفق.

> البرنامج مجاني بترخيص MIT. تنتهي صلاحية الرصيد التجريبي. تحقق من استهلاك الحساب كله وتكلفة الأقراص وعناوين IP وحركة البيانات. تنبيه الميزانية وحده لا يوقف الإنفاق.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

نوصي باستخدام Google لخيار E2. أنشئ حسابًا ومشروعًا مرتبطًا بالفوترة وفعّل Compute Engine وIAP. اختر آلة واحدة في us-central1 أو us-east1 أو us-west1 دون عنوان IPv4 خارجي أو NAT أو موازن تحميل. اسمح بالاتصال على TCP 22 من 35.235.240.0/20 إلى هذه الآلة فقط وامنح المشغّل صلاحيات نفق IAP وSSH. يلزم حساب فوترة نشط بعد انتهاء التجربة. تشمل الحصة الشهرية المشتركة ساعات تشغيل جهاز واحد و30 غيغابايت شهريًا من الأقراص العادية و1 غيغابايت من البيانات الصادرة من أمريكا الشمالية إلى الوجهات المؤهلة باستثناء الصين وأستراليا.

[الحصص المجانية · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

لمعمارية Arm، أنشئ حساب Oracle واختر المنطقة الرئيسية وصورة Ubuntu المؤهلة وأضف مفتاح SSH العام. تحقق من سعر عنوان IP العام واحصر TCP 22 في عنوانك للاتصال المباشر. يتشارك الحساب حصة A1 الشهرية التي تعادل حتى وحدتي OCPU وذاكرة 12 غيغابايت، مع 200 غيغابايت مشتركة بين أقراص الإقلاع ووحدات التخزين الكتلي.

قد ينحصر خيار E2 Micro لدى Oracle في نطاق إتاحة واحد. إذا لم تتوفر سعة A1 فاترك اختيار نطاق الأعطال تلقائيًا وجرّب حجمًا أصغر أو نطاق إتاحة آخر مؤهلًا في المنطقة نفسها أو انتظر. قد يغيّر الدفع حسب الاستخدام (PAYG) حدود الحساب والدعم، لكنه لا يضمن السعة وقد تترتب عليه تكاليف.

[الحصص المجانية · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. تحضير الحزمة على حاسوبك

فك ضغط ZIP وافتح الطرفية في مجلد `Cargo.toml`. نفّذ أوامر المزوّد المختار سطرًا بسطر. استخدم `py` على Windows عند الحاجة. احفظ قيمة SHA-256 المعروضة. تتضمن الحزمة OceanoHub Lite (Rust).

[تنزيل ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

استبدل `PROJECT_ID` و`VM` و`ZONE` بمعرّف المشروع واسم الآلة والنطاق. في Oracle ضع مسار المفتاح الخاص مكان `KEY` وعنوان الخادم مكان `HOST`.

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

## 2. التثبيت على الخادم

تحقق من المعمارية والملف عبر جلسة SSH.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

توقف إذا اختلفت قيمة SHA-256 عن القيمة على حاسوبك. إذا تطابقت القيمتان فثبّت في مجلد جديد وتأكد من ظهور **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. فتح لوحة التحكم الخاصة

أبقِ النفق المناسب مفتوحًا في طرفية ثانية على حاسوبك. لا تفتح المنفذين 3420 و8080 للإنترنت. يصل الرابطان أدناه إلى الخادم عبر SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [فتح الموقع](http://127.0.0.1:8080)

## 4. النشر واستعادة إصدار سابق

اعرض المفتاح في جلسة SSH خاصة بالأمر `sudo cat /var/lib/oceanohub/admin.key`. سمّ الإصدار واختر مجلدًا عامًا يحتوي على `index.html` في جذره ثم أكّد بالمفتاح. لا ترفع أي أسرار. الحد لكل إصدار 1,000 ملف و8 MiB. فعّل `inicio` للعودة إلى المثال.

| Português (Brasil) | العربية |
| --- | --- |
| Nova publicação | نشر إصدار جديد |
| Abrir site | فتح الموقع |
| Ativar | تفعيل |
| Domínio e HTTPS | النطاق وHTTPS |
| Planejador de VM | مخطط الآلة الافتراضية |
| Idioma | اللغة |
| Automático | تلقائي |

<a id="https"></a>

## 5. إتاحة الموقع للزوار عبر HTTPS

تحقق من تكلفة الاتصال العام. وجّه DNS إلى العنوان العام وافتح للموقع منفذي TCP 80 و443 فقط. ثبّت Caddy واستبدل `site.example.org` بنطاقك في Caddyfile. أبقِ لوحة التحكم خلف نفق SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

احتفظ بنسخة خاصة من `/var/lib/oceanohub` قبل التحديث. عند الانتهاء راجع الأقراص وعناوين IP المحجوزة والفاتورة. قد تستمر بعض الرسوم بعد إيقاف الآلة.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
