# OceanoHub Community · العربية

<div dir="rtl">

> **عمل OceanoHub بذاكرة وصول عشوائي قدرها 208 MiB فقط**
>
> على آلة افتراضية تعمل بنظام Debian 12 من دون مساحة تبديل، عالج الإصدار 0.6.0 ما مجموعه 360 طلب HTTP. وفي كل دورة من ست دورات، نشر صفحة بحجم 1 MiB ثم استعاد الإصدار السابق. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[دليل التثبيت](../cloud/ar.md) · [عرض تجريبي](https://oceanohub.com/apps/oceanohub-community/demo/) · [مخطط الآلة الافتراضية](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · موقع · مدونة · متجر](../WORDPRESS.md)** · استخدم نطاقًا أو نطاقًا فرعيًا منفصلًا. يتم تثبيت WooCommerce للمتجر دون تفعيل الدفع. [📷](../GALERIA.md#wordpress)

## مقارنة لوحات تحكم الاستضافة

| اللوحة | الترخيص | ذاكرة الخادم | الاستخدام |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | مجاني · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | موقع ثابت واحد مع إمكانية استعادة الإصدارات |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | مدفوع | 2 GB (Ubuntu) | حساب واحد مع بريد إلكتروني وقواعد بيانات |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | مدفوع | 1 GB + 1 GB swap (Linux) | حتى 10 نطاقات |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | مجاني أو Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | مجاني | <span dir="ltr">1 GB</span> (من دون <span dir="ltr">SpamAssassin + ClamAV</span>) | DNS والبريد الإلكتروني والنسخ الاحتياطي |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | مجاني | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | مجاني على خادمك | <span dir="ltr">2 GB</span> (موصى به) | النشر عبر Git وإدارة الحاويات |

كان 208 MiB أقل حجم ذاكرة اجتازت به الآلة الافتراضية الاختبار. قد يتطلب التشغيل الفعلي ذاكرة أكبر. الأرقام الأخرى مأخوذة من متطلبات المورّدين أو توصياتهم. [طريقة الاختبار والمصادر](../COMPARE.md)

‏OceanoHub Community هو إصدار Lite المجاني ومفتوح المصدر من [OceanoHub](https://oceanohub.com/). تظل النسخة الكاملة خاصة. يمكنك تحسين هذا الإصدار المكتوب بلغة Rust و[اقتراح تغييراتك](../../CONTRIBUTING.md).

</div>
