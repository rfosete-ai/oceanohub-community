# OceanoHub Community · বাংলা

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM পরিকল্পনা](https://oceanohub.com/apps/oceanohub-community/planejador/) · [স্ক্রিনশট](../GALERIA.md) · [MIT](../../LICENSE) · [অফলাইন পরিকল্পক](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · ডাউনলোড Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [ইনস্টল করুন](../WORDPRESS.md) · [ফাইল · SFTP](../FILES.md)

ওয়েবসাইট / ব্লগ · 1 GiB · দোকান · 2 GiB. SSH দিয়ে একবার VM প্রস্তুত করুন। মেমরির পরিমাণ আনুমানিক। রিসোর্স বাড়ানোর আগে খরচ দেখুন।

OceanoHub Community হলো [OceanoHub](https://oceanohub.com/)-এর বিনামূল্যের ওপেন সোর্স Lite সংস্করণ। পূর্ণ সংস্করণের সোর্স কোড ব্যক্তিগত থাকে। Rust-এ তৈরি এই সংস্করণটি উন্নত করে [পরিবর্তন পাঠাতে পারেন](../../CONTRIBUTING.md)।

## ছোট ক্লাউড ভিএমে স্ট্যাটিক সাইট চালান

একটি সেবাদাতা বেছে নিন। একজন পরিচালকের জন্য একটি ভিএমে একটি সাইটের সর্বোচ্চ ২৪টি সংস্করণ থাকে। নিজের কম্পিউটার থেকে SSH টানেলে ব্যক্তিগত প্যানেল খুলুন। টানেল বন্ধ করলেও সেবা চলবে।

> MIT লাইসেন্সের সফটওয়্যারটি বিনামূল্যে ব্যবহার করা যায়। ট্রায়াল ক্রেডিটের মেয়াদ শেষ হয়। পুরো অ্যাকাউন্টের ব্যবহার, ডিস্ক, আইপি ও ট্রাফিকের খরচ দেখুন। শুধু বাজেটের সতর্কবার্তা খরচ থামায় না।

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2-এর জন্য Google বেছে নিন। নিবন্ধন করে বিলিংসহ প্রজেক্ট তৈরি করুন। Compute Engine ও IAP চালু করুন। us-central1, us-east1 বা us-west1-এ একটি ভিএম নিন। বাহ্যিক IPv4, NAT ও লোড ব্যালান্সার বাদ দিন। এই ভিএমে শুধু 35.235.240.0/20 থেকে TCP 22 খুলুন। পরিচালককে IAP টানেল ও SSH-এর অনুমতি দিন। ট্রায়ালের পর সক্রিয় বিলিং অ্যাকাউন্ট লাগবে। সবার ভাগের মাসিক সীমা একটি ভিএমের সময়, ৩০ GB-মাস স্ট্যান্ডার্ড ডিস্ক এবং উত্তর আমেরিকা থেকে চীন ও অস্ট্রেলিয়া বাদে যোগ্য গন্তব্যে ১ GB ডেটা পাঠানো।

[বিনামূল্যের সীমা · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm-এর জন্য Oracle-এ নিবন্ধন করে মূল অঞ্চল ও যোগ্য Ubuntu ইমেজ বাছুন। SSH পাবলিক কী যোগ করুন। সরাসরি SSH-এর জন্য পাবলিক আইপির খরচ দেখুন এবং TCP 22 শুধু নিজের আইপিতে সীমিত রাখুন। পুরো অ্যাকাউন্টের মাসিক A1 সীমা সর্বোচ্চ ২ OCPU ও ১২ GB RAM-এর সমান। বুট ও ব্লক ভলিউম মিলিয়ে ২০০ GB।

Oracle-এর E2 Micro একটি মাত্র অ্যাভেইলেবিলিটি ডোমেনে পাওয়া যেতে পারে। A1 খালি না থাকলে ফল্ট ডোমেন স্বয়ংক্রিয় রাখুন, ছোট ভিএম বা মূল অঞ্চলে অন্য যোগ্য ডোমেন চেষ্টা করুন, অথবা অপেক্ষা করুন। PAYG-তে সীমা ও সহায়তা বদলাতে পারে। এতে জায়গা পাওয়ার নিশ্চয়তা নেই এবং খরচ হতে পারে।

[বিনামূল্যের সীমা · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. কম্পিউটারে প্যাকেজ তৈরি করুন

ZIP খুলে `Cargo.toml`-এর ফোল্ডারে টার্মিনাল চালু করুন। শুধু নির্বাচিত সেবাদাতার কমান্ড একবারে একটি করে চালান। Windows-এ `py` ব্যবহার করা যায়। প্রদর্শিত SHA-256 রাখুন। প্যাকেজে OceanoHub Lite (Rust) আছে।

[ZIP ডাউনলোড · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

`PROJECT_ID`, `VM` ও `ZONE` বদলে প্রজেক্ট আইডি, ইনস্ট্যান্সের নাম ও জোন দিন। Oracle-এর জন্য `KEY`-তে SSH প্রাইভেট কীর পাথ ও `HOST`-এ সার্ভারের আইপি দিন।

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

## 2. ভিএমে ইনস্টল করুন

SSH সেশনে আর্কিটেকচার ও পাঠানো ফাইল দেখুন।

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

কম্পিউটারের SHA-256 না মিললে থামুন। মিললে নতুন ফোল্ডারে ইনস্টল করে **OK** দেখুন।

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. ব্যক্তিগত প্যানেল খুলুন

কম্পিউটারের দ্বিতীয় টার্মিনালে সঠিক টানেল চালু রাখুন। 3420 ও 8080 পোর্ট ইন্টারনেটে খুলবেন না। নিচের লিংকগুলো SSH দিয়ে ভিএমে পৌঁছায়।

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [সাইট খুলুন](http://127.0.0.1:8080)

## 4. প্রকাশ ও পুনরুদ্ধার

ব্যক্তিগত SSH টার্মিনালে `sudo cat /var/lib/oceanohub/admin.key` দিয়ে লেখার কী নিন। প্যানেলে সংস্করণের নাম দিন। মূল স্তরে `index.html` আছে এমন প্রকাশযোগ্য ফোল্ডার বেছে কী দিয়ে নিশ্চিত করুন। গোপন তথ্য পাঠাবেন না। প্রতি সংস্করণে ১,০০০ ফাইল ও 8 MiB সীমা। নমুনায় ফিরতে `inicio` চালু করুন।

| Português (Brasil) | বাংলা |
| --- | --- |
| Nova publicação | নতুন রিলিজ |
| Abrir site | সাইট খুলুন |
| Ativar | সক্রিয় করুন |
| Domínio e HTTPS | ডোমেইন ও HTTPS |
| Planejador de VM | VM পরিকল্পনা |
| Idioma | ভাষা |
| Automático | স্বয়ংক্রিয় |

<a id="https"></a>

## 5. HTTPS-এ সাইট দেখান

দর্শকদের জন্য পাবলিক সংযোগের খরচ দেখুন। DNS পাবলিক ঠিকানায় দিন। সাইটের জন্য শুধু TCP 80 ও 443 খুলুন। Caddy ইনস্টল করে Caddyfile-এ `site.example.org` বদলে নিজের ডোমেন দিন। প্যানেল SSH-এর আড়ালে রাখুন।

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

আপডেটের আগে `/var/lib/oceanohub`-এর ব্যক্তিগত কপি রাখুন। শেষে ডিস্ক, সংরক্ষিত আইপি ও বিল দেখুন। ভিএম বন্ধ করলেও কিছু খরচ চলতে পারে।

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
