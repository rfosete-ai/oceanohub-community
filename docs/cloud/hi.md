# OceanoHub Community · हिन्दी

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM योजनाकार](https://oceanohub.com/apps/oceanohub-community/planejador/) · [स्क्रीनशॉट](../GALERIA.md) · [MIT](../../LICENSE) · [ऑफ़लाइन योजना](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · डाउनलोड करें Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [इंस्टॉल करें](../WORDPRESS.md) · [फ़ाइलें · SFTP](../FILES.md)

वेबसाइट / ब्लॉग · 1 GiB · दुकान · 2 GiB. SSH से एक बार VM तैयार करें। मेमोरी का आँकड़ा अनुमानित है। संसाधन बढ़ाने से पहले लागत जाँचें।

OceanoHub Community, [OceanoHub](https://oceanohub.com/) का मुफ़्त और ओपन सोर्स Lite संस्करण है। पूरा संस्करण निजी है। आप Rust में बने इस संस्करण को बेहतर बना सकते हैं और [अपने बदलाव भेज सकते हैं](../../CONTRIBUTING.md)।

## छोटी क्लाउड VM पर अपनी स्टैटिक वेबसाइट चलाएँ

एक सेवा चुनें। एक व्यवस्थापक एक साइट और उसके 24 संस्करण संभाल सकता है। निजी पैनल आपके कंप्यूटर पर SSH टनल से खुलता है। टनल बंद करने पर भी सेवा VM पर चलती रहती है।

> सॉफ़्टवेयर MIT लाइसेंस के तहत मुफ़्त है। शुरुआती क्रेडिट की समय सीमा होती है। पूरे खाते का इस्तेमाल और डिस्क, IP व ट्रैफ़िक के शुल्क जाँचें। बजट का अलर्ट अपने आप खर्च नहीं रोकता।

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2 के लिए Google चुनें। खाता बनाएँ, प्रोजेक्ट को बिलिंग खाते से जोड़ें और Compute Engine व IAP चालू करें। us-central1, us-east1 या us-west1 में एक VM बनाएँ। बाहरी IPv4, NAT और लोड बैलेंसर छोड़ दें। केवल इस VM के लिए 35.235.240.0/20 से TCP 22 की अनुमति दें। व्यवस्थापक को IAP टनल और SSH की अनुमति चाहिए। ट्रायल के बाद बिलिंग खाता सक्रिय होना ज़रूरी है। खाते के साझा मासिक कोटे में एक VM के घंटे, 30 GB-माह मानक डिस्क और उत्तरी अमेरिका से पात्र गंतव्यों के लिए 1 GB आउटबाउंड डेटा शामिल हैं। चीन और ऑस्ट्रेलिया शामिल नहीं हैं।

[मुफ़्त सीमा · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm के लिए Oracle खाते का मुख्य क्षेत्र चुनें। मुफ़्त योजना में शामिल Ubuntu इमेज और अपनी सार्वजनिक SSH कुंजी लगाएँ। सीधे SSH के लिए सार्वजनिक IP का शुल्क जाँचें और TCP 22 केवल अपने IP के लिए खोलें। पूरे खाते में A1 की मासिक सीमा 2 OCPU और 12 GB RAM तक है। बूट और ब्लॉक वॉल्यूम मिलकर 200 GB साझा करते हैं।

Oracle में E2 Micro एक ही उपलब्धता डोमेन तक सीमित हो सकता है। A1 में जगह न मिले तो फ़ॉल्ट डोमेन का चयन स्वचालित रखें, छोटी VM या उसी क्षेत्र का दूसरा पात्र डोमेन आज़माएँ या इंतज़ार करें। PAYG से सीमा और सहायता बदल सकती है। क्षमता की गारंटी नहीं है और शुल्क लग सकता है।

[मुफ़्त सीमा · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. अपने कंप्यूटर पर पैकेज तैयार करें

ZIP खोलकर `Cargo.toml` वाले फ़ोल्डर में टर्मिनल खोलें। अपनी सेवा के कमांड एक-एक करके चलाएँ। Windows पर ज़रूरत हो तो `py` इस्तेमाल करें। दिखाया गया SHA-256 सहेजें। पैकेज में OceanoHub Lite (Rust) शामिल है।

[ZIP डाउनलोड करें · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

`PROJECT_ID`, `VM` और `ZONE` की जगह प्रोजेक्ट आईडी, मशीन का नाम और ज़ोन डालें। Oracle में `KEY` की जगह निजी कुंजी का पथ और `HOST` की जगह सर्वर का IP दें।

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

## 2. VM पर इंस्टॉल करें

SSH सत्र में मशीन का आर्किटेक्चर और फ़ाइल जाँचें।

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

यदि SHA-256 कंप्यूटर के मान से अलग है तो रुकें। मेल खाने पर नई डायरेक्टरी में इंस्टॉल करें और **OK** देखें।

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. निजी पैनल खोलें

कंप्यूटर के दूसरे टर्मिनल में टनल चालू रखें। पोर्ट 3420 और 8080 इंटरनेट पर न खोलें। नीचे के लिंक SSH से VM तक पहुँचते हैं।

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [साइट खोलें](http://127.0.0.1:8080)

## 4. साइट प्रकाशित करें या पिछला संस्करण बहाल करें

निजी SSH टर्मिनल में `sudo cat /var/lib/oceanohub/admin.key` चलाएँ। पैनल में संस्करण का नाम दें, ऐसा सार्वजनिक फ़ोल्डर चुनें जिसके मूल में `index.html` हो और कुंजी से पुष्टि करें। गोपनीय फ़ाइलें अपलोड न करें। प्रति संस्करण 1,000 फ़ाइलें और 8 MiB तक की अनुमति है। उदाहरण पर लौटने के लिए `inicio` सक्रिय करें।

| Português (Brasil) | हिन्दी |
| --- | --- |
| Nova publicação | नई रिलीज़ |
| Abrir site | साइट खोलें |
| Ativar | सक्रिय करें |
| Domínio e HTTPS | डोमेन और HTTPS |
| Planejador de VM | VM योजनाकार |
| Idioma | भाषा |
| Automático | स्वचालित |

<a id="https"></a>

## 5. आगंतुकों के लिए HTTPS चालू करें

सार्वजनिक कनेक्शन का खर्च जाँचें। DNS को सार्वजनिक पते पर सेट करें। साइट के लिए केवल TCP 80 और 443 खोलें। Caddy इंस्टॉल करके Caddyfile में `site.example.org` की जगह अपना डोमेन डालें। पैनल केवल SSH से खोलें।

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

अपडेट से पहले `/var/lib/oceanohub` की निजी प्रति रखें। काम पूरा होने पर डिस्क, आरक्षित IP और बिल जाँचें। VM बंद करने के बाद भी शुल्क लग सकता है।

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
