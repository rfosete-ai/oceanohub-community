# OceanoHub Community · עברית

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [תכנון מכונה וירטואלית](https://oceanohub.com/apps/oceanohub-community/planejador/) · [צילומי מסך](../GALERIA.md) · [MIT](../../LICENSE) · [מתכנן לא מקוון](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · הורדה Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [התקנה](../WORDPRESS.md) · [קבצים · SFTP](../FILES.md)

אתר / בלוג · 1 GiB · חנות · 2 GiB. יש להכין את המכונה פעם אחת דרך SSH. נתוני הזיכרון משוערים. יש לבדוק עלויות לפני הוספת משאבים.

OceanoHub Community היא מהדורת Lite חינמית בקוד פתוח של [OceanoHub](https://oceanohub.com/). קוד המקור של הגרסה המלאה נשאר פרטי. אפשר לשפר מהדורה זו שנכתבה ב־Rust ו[להציע שינויים](../../CONTRIBUTING.md).

## אירוח אתר סטטי במכונה וירטואלית קטנה בענן

בחרו ספק אחד. בכל מכונה מנהל אחד יכול לנהל אתר אחד ולשמור עד 24 גרסאות. לוח הבקרה הפרטי נפתח במחשב שלכם דרך מנהרת SSH. השירות ממשיך לפעול גם לאחר סגירת המנהרה.

> התוכנה חינמית ברישיון MIT. לתקופת הניסיון יש תאריך סיום. בדקו את השימוש בכל החשבון ואת מחירי הדיסקים, כתובות ה־IP והתעבורה. התראת תקציב לבדה אינה עוצרת חיובים.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

עבור E2 מומלץ לבחור ב־Google. הירשמו, צרו פרויקט עם חיוב פעיל והפעילו את Compute Engine ואת IAP. בחרו מכונה אחת באזור us-central1, us-east1 או us-west1 ללא IPv4 חיצוני, NAT או מאזן עומסים. אפשרו TCP 22 אל המכונה רק מהטווח 35.235.240.0/20 ותנו למנהל הרשאות למנהרת IAP ול־SSH. אחרי תקופת הניסיון דרוש חשבון חיוב פעיל. המכסה החודשית המשותפת כוללת שעות של מכונה אחת, 30 GB לחודש של דיסק רגיל ו־1 GB של תעבורה יוצאת מצפון אמריקה ליעדים זכאים מלבד סין ואוסטרליה.

[מכסות חינם · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

עבור Arm הירשמו ב־Oracle ובחרו אזור בית ותמונת Ubuntu במסגרת המכסה. הוסיפו מפתח SSH ציבורי. לחיבור ישיר בדקו את מחיר הכתובת הציבורית והגבילו TCP 22 לכתובת שלכם. מכסת A1 החודשית בכל החשבון שוות ערך לעד 2 OCPU וזיכרון של 12 GB. נפחי האתחול והבלוקים חולקים 200 GB.

ייתכן ש־E2 Micro של Oracle מוגבלת למתחם זמינות אחד. אם חסרה קיבולת ל־A1, השאירו את בחירת מתחם התקלה אוטומטית, נסו מכונה קטנה יותר או מתחם זמינות זכאי אחר באזור הבית, או המתינו. PAYG עשוי לשנות מגבלות ותמיכה, אך אינו מבטיח קיבולת ועלול לגרור חיוב.

[מכסות חינם · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. הכנת החבילה במחשב

חלצו את קובץ ה־ZIP ופתחו מסוף בתיקייה של `Cargo.toml`. הריצו רק את פקודות הספק שבחרתם, אחת בכל פעם. ב־Windows אפשר להשתמש ב־`py`. שמרו את ערך SHA-256 המוצג. החבילה כוללת OceanoHub Lite (Rust).

[הורדת ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

החליפו את `PROJECT_ID`, `VM` ואת `ZONE` במזהה הפרויקט, בשם המכונה ובאזור הזמינות. ב־Oracle החליפו את `KEY` בנתיב למפתח SSH הפרטי ואת `HOST` בכתובת השרת.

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

## 2. התקנה במכונה

בדקו בחיבור SSH את הארכיטקטורה ואת הקובץ שהועבר.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

אם ערך SHA-256 שונה מזה שבמחשב, עצרו. אם הערכים זהים, התקינו בתיקייה חדשה וחפשו **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. פתיחת לוח הבקרה הפרטי

השאירו את המנהרה המתאימה פתוחה במסוף שני במחשב. אל תחשפו את היציאות 3420 ו־8080 לאינטרנט. הקישורים הבאים מובילים למכונה באמצעות SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [פתיחת האתר](http://127.0.0.1:8080)

## 4. פרסום ושחזור

קראו את מפתח הכתיבה במסוף SSH פרטי באמצעות `sudo cat /var/lib/oceanohub/admin.key`. תנו שם לגרסה בלוח, בחרו תיקייה ציבורית עם `index.html` בשורש ואשרו עם המפתח. אל תעלו פרטי גישה. הגבול לגרסה הוא 1,000 קבצים ו־8 MiB. הפעילו את `inicio` כדי לחזור לדוגמה.

| Português (Brasil) | עברית |
| --- | --- |
| Nova publicação | פרסום גרסה חדשה |
| Abrir site | פתיחת האתר |
| Ativar | הפעלה |
| Domínio e HTTPS | דומיין ו־HTTPS |
| Planejador de VM | תכנון מכונה וירטואלית |
| Idioma | שפה |
| Automático | אוטומטי |

<a id="https"></a>

## 5. גישה לאתר דרך HTTPS

בדקו את מחיר הנתיב הציבורי למבקרים. הפנו את ה־DNS לכתובת הציבורית, פתחו לאתר רק TCP 80 ו־443 והתקינו Caddy. החליפו את `site.example.org` בקובץ Caddyfile בשם המתחם שלכם. השאירו את הלוח מאחורי SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

לפני עדכון שמרו עותק פרטי של `/var/lib/oceanohub`. בסיום בדקו דיסקים, כתובות IP שמורות וחיובים. עצירת המכונה עלולה להשאיר משאבים בתשלום.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
