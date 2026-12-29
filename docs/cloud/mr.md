# OceanoHub Community · मराठी

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM नियोजक](https://oceanohub.com/apps/oceanohub-community/planejador/) · [स्क्रीनशॉट](../GALERIA.md) · [MIT](../../LICENSE) · [ऑफलाइन नियोजन साधन](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · डाउनलोड करा Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [स्थापित करा](../WORDPRESS.md) · [फाइल्स · SFTP](../FILES.md)

संकेतस्थळ / ब्लॉग · 1 GiB · दुकान · 2 GiB. SSH द्वारे एकदा VM तयार करा. मेमरीचा अंदाज दिला आहे. संसाधने वाढवण्यापूर्वी खर्च तपासा.

OceanoHub Community ही [OceanoHub](https://oceanohub.com/) ची मोफत, मुक्त स्रोत Lite आवृत्ती आहे. पूर्ण आवृत्तीचा कोड खाजगी राहतो. Rust मध्ये लिहिलेली ही आवृत्ती सुधारून तुम्ही [बदल सुचवू शकता](../../CONTRIBUTING.md).

## छोट्या क्लाउड VM वर स्थिर वेबसाइट चालवा

एक सेवा पुरवठादार निवडा. एका VM वर एक प्रशासक एक साइट आणि तिच्या २४ आवृत्त्या सांभाळू शकतो. संगणकावरून SSH बोगद्याद्वारे खाजगी पॅनल उघडा. बोगदा बंद केला तरी सेवा सुरू राहते.

> MIT परवान्याचे सॉफ्टवेअर मोफत आहे. चाचणीची क्रेडिटे संपतात. संपूर्ण खात्याचा वापर, डिस्क, IP आणि डेटा वाहतुकीचे दर तपासा. केवळ बजेटचा इशारा खर्च थांबवत नाही.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2 साठी Google सुचवतो. नोंदणी करून बिलिंग असलेला प्रकल्प तयार करा. Compute Engine आणि IAP सुरू करा. us-central1, us-east1 किंवा us-west1 मध्ये एक VM निवडा. बाह्य IPv4, NAT आणि लोड बॅलन्सर टाळा. या VM वर फक्त 35.235.240.0/20 मधून TCP 22 ला परवानगी द्या. प्रशासकाला IAP बोगदा व SSH चे अधिकार द्या. चाचणीनंतर सक्रिय बिलिंग खाते लागते. सामायिक मासिक मर्यादेत एका VM चे तास, ३० GB-महिने सामान्य डिस्क आणि उत्तर अमेरिकेतून चीन व ऑस्ट्रेलिया वगळता पात्र ठिकाणी पाठवलेला १ GB डेटा समाविष्ट आहे.

[मोफत मर्यादा · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm साठी Oracle वर नोंदणी करून मुख्य प्रदेश व पात्र Ubuntu प्रतिमा निवडा आणि सार्वजनिक SSH किल्ली जोडा. थेट SSH साठी सार्वजनिक IP चा दर तपासा आणि TCP 22 फक्त आपल्या IP पुरता खुला ठेवा. खात्याची A1 मासिक मर्यादा जास्तीत जास्त २ OCPU व १२ GB RAM इतकी आहे. बूट आणि ब्लॉक व्हॉल्यूमसाठी मिळून २०० GB आहेत.

Oracle E2 Micro फक्त एका उपलब्धता डोमेनमध्ये मिळू शकते. A1 साठी जागा नसेल तर दोष डोमेनची निवड स्वयंचलित ठेवा. लहान VM किंवा मुख्य प्रदेशातील दुसरे पात्र डोमेन वापरून पाहा किंवा थांबा. PAYG मुळे मर्यादा व सहाय्य बदलू शकते, पण जागेची हमी मिळत नाही आणि शुल्क लागू शकते.

[मोफत मर्यादा · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. संगणकावर पॅकेज तयार करा

ZIP उघडून `Cargo.toml` असलेल्या फोल्डरमध्ये टर्मिनल उघडा. फक्त आपल्या पुरवठादाराच्या आज्ञा एकेक करून चालवा. Windows वर `py` वापरू शकता. दिसलेले SHA-256 मूल्य जतन करा. पॅकेजमध्ये OceanoHub Lite (Rust) आहे.

[ZIP डाउनलोड करा · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

`PROJECT_ID`, `VM` आणि `ZONE` ऐवजी प्रकल्प ID, मशीनचे नाव आणि झोन लिहा. Oracle साठी `KEY` ऐवजी खाजगी SSH किल्लीचा मार्ग आणि `HOST` ऐवजी सर्व्हरचा IP द्या.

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

## 2. VM वर स्थापित करा

SSH सत्रात संगणकाची रचना आणि पाठवलेली फाइल तपासा.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

संगणकावरील SHA-256 जुळत नसेल तर थांबा. जुळत असेल तर नवीन फोल्डरमध्ये स्थापित करा आणि **OK** दिसते का ते पाहा.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. खाजगी पॅनल उघडा

संगणकाच्या दुसऱ्या टर्मिनलमध्ये योग्य बोगदा सुरू ठेवा. 3420 आणि 8080 पोर्ट इंटरनेटसाठी उघडू नका. खालील दुवे SSH द्वारे VM वर जातात.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [साइट उघडा](http://127.0.0.1:8080)

## 4. प्रकाशित करा आणि मागील आवृत्ती परत आणा

खाजगी SSH टर्मिनलमध्ये `sudo cat /var/lib/oceanohub/admin.key` वापरून लेखनाची किल्ली मिळवा. पॅनलमध्ये आवृत्तीला नाव द्या, मुळाशी `index.html` असलेला सार्वजनिक फोल्डर निवडा आणि किल्लीने पुष्टी करा. गुप्त माहिती पाठवू नका. प्रत्येक आवृत्तीत १,००० फाइल आणि 8 MiB पर्यंत जागा आहे. नमुन्यासाठी `inicio` सक्रिय करा.

| Português (Brasil) | मराठी |
| --- | --- |
| Nova publicação | नवीन आवृत्ती |
| Abrir site | साइट उघडा |
| Ativar | सक्रिय करा |
| Domínio e HTTPS | डोमेन आणि HTTPS |
| Planejador de VM | VM नियोजक |
| Idioma | भाषा |
| Automático | स्वयंचलित |

<a id="https"></a>

## 5. HTTPS वर साइट उपलब्ध करा

सार्वजनिक मार्गाचा खर्च तपासा. DNS सार्वजनिक पत्त्याकडे वळवा, साइटसाठी केवळ TCP 80 व 443 उघडा आणि Caddy स्थापित करा. Caddyfile मध्ये `site.example.org` ऐवजी आपले डोमेन द्या. पॅनलसाठी SSH वापरा.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

अद्ययावत करण्यापूर्वी `/var/lib/oceanohub` ची खाजगी प्रत ठेवा. काम संपल्यावर डिस्क, राखीव IP व बिल तपासा. VM थांबवूनही काही संसाधनांचे शुल्क सुरू राहू शकते.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
