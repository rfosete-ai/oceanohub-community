# OceanoHub Community · עברית

<div dir="rtl">

> **מערכת OceanoHub פעלה עם 208 MiB של זיכרון RAM בלבד**
>
> במכונה וירטואלית עם Debian 12 ללא שטח החלפה, גרסה 0.6.0 טיפלה ב־360 בקשות HTTP. בכל אחד מששת הסבבים פורסם דף בגודל 1 MiB ולאחר מכן שוחזרה הגרסה הקודמת. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[מדריך התקנה](../cloud/he.md) · [הדגמה](https://oceanohub.com/apps/oceanohub-community/demo/) · [תכנון מכונה וירטואלית](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · אתר · בלוג · חנות](../WORDPRESS.md)** · יש להשתמש בדומיין או בתת־דומיין נפרד. בחנות יותקן WooCommerce בלי להפעיל תשלומים. [📷](../GALERIA.md#wordpress)

## השוואה בין לוחות בקרה לאחסון אתרים

| לוח בקרה | רישיון | זיכרון השרת | שימוש נפוץ |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | חינם · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | אתר סטטי אחד עם שחזור גרסאות |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | בתשלום | 2 GB (Ubuntu) | חשבון אחד עם דוא״ל ומסדי נתונים |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | בתשלום | 1 GB + 1 GB swap (Linux) | עד 10 שמות מתחם |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | חינם או Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | חינם | <span dir="ltr">1 GB</span> (ללא <span dir="ltr">SpamAssassin + ClamAV</span>) | DNS, דוא״ל וגיבויים |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | חינם | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | חינם בשרת פרטי | <span dir="ltr">2 GB</span> (מומלץ) | פריסה באמצעות Git וניהול קונטיינרים |

נפח הזיכרון הקטן ביותר שבו המכונה הווירטואלית עברה את הבדיקה היה 208 MiB. בסביבת ייצור ייתכן שיידרש יותר זיכרון. שאר הנתונים מבוססים על דרישות הספקים או המלצותיהם. [שיטת הבדיקה ומקורות](../COMPARE.md)

OceanoHub Community היא מהדורת Lite חינמית בקוד פתוח של [OceanoHub](https://oceanohub.com/). קוד המקור של הגרסה המלאה נשאר פרטי. אפשר לשפר מהדורה זו שנכתבה ב־Rust ו[להציע שינויים](../../CONTRIBUTING.md).

</div>
