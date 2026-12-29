# OceanoHub Community · தமிழ்

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM திட்டமிடல்](https://oceanohub.com/apps/oceanohub-community/planejador/) · [திரைப் படங்கள்](../GALERIA.md) · [MIT](../../LICENSE) · [இணையமற்ற திட்டமிடல் கருவி](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · பதிவிறக்கு Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [நிறுவு](../WORDPRESS.md) · [கோப்புகள் · SFTP](../FILES.md)

இணையதளம் / வலைப்பதிவு · 1 GiB · கடை · 2 GiB. SSH வழியாக ஒருமுறை VM ஐத் தயாரிக்கவும். நினைவக அளவு மதிப்பீடு. வளங்களைச் சேர்க்கும் முன் செலவைச் சரிபார்க்கவும்.

OceanoHub Community என்பது [OceanoHub](https://oceanohub.com/) திட்டத்தின் இலவசத் திறந்த மூல Lite பதிப்பு. முழுப் பதிப்பின் மூலக் குறியீடு தனிப்பட்டதாக இருக்கும். Rust மொழியில் உருவான இந்தப் பதிப்பை மேம்படுத்தி [மாற்றங்களை முன்மொழியலாம்](../../CONTRIBUTING.md).

## சிறிய கிளவுட் மெய்நிகர் இயந்திரத்தில் நிலையான இணையதளத்தை இயக்குதல்

ஒரு சேவை வழங்குநரைத் தேர்ந்தெடுக்கவும். ஒரு நிர்வாகி ஒரு VM-இல் ஒரு தளத்தையும் 24 பதிப்புகள் வரையிலும் நிர்வகிக்கலாம். உங்கள் கணினியில் SSH சுரங்கம் மூலம் தனிப்பட்ட கட்டுப்பாட்டுப் பலகையைத் திறக்கலாம். சுரங்கத்தை மூடியதும் சேவை தொடர்ந்து இயங்கும்.

> MIT உரிமமுள்ள மென்பொருள் இலவசம். சோதனைக் காலச் சலுகைகள் காலாவதியாகும். கணக்கு முழுவதுமான பயன்பாடு, வட்டு, IP, தரவுப் போக்குவரத்துக் கட்டணங்களைச் சரிபார்க்கவும். செலவு எச்சரிக்கை மட்டும் கட்டணத்தைத் தடுக்காது.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2-க்கு Google பரிந்துரைக்கப்படுகிறது. பதிவு செய்து கட்டணக் கணக்கை இணைத்த திட்டத்தில் Compute Engine மற்றும் IAP-ஐ இயக்கவும். us-central1, us-east1 அல்லது us-west1 பகுதியில் ஒரு VM தேர்ந்தெடுக்கவும். வெளிப்புற IPv4, NAT, சுமைப் பகிர்வைத் தவிர்க்கவும். இந்த VM-க்கு 35.235.240.0/20 இலிருந்து மட்டும் TCP 22 அனுமதிக்கவும். நிர்வாகிக்கு IAP சுரங்கம் மற்றும் SSH அனுமதிகள் வழங்கவும். சோதனைக்குப் பிறகு செயலில் உள்ள கட்டணக் கணக்கு தேவை. மாதப் பொது ஒதுக்கீடு ஒரு VM-இன் மணிநேரங்கள், 30 GB-மாதம் நிலையான வட்டு, வட அமெரிக்காவிலிருந்து சீனா மற்றும் ஆஸ்திரேலியா தவிர தகுதியுள்ள பகுதிகளுக்கு 1 GB தரவு வெளியேற்றம்.

[இலவச ஒதுக்கீடுகள் · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm-க்கு Oracle-இல் பதிவு செய்து முதன்மைப் பகுதியையும் தகுதியுள்ள Ubuntu படிமத்தையும் தேர்ந்தெடுக்கவும். பொது SSH விசையைச் சேர்க்கவும். நேரடி SSH அணுகலுக்கு பொது IP கட்டணத்தைச் சரிபார்த்து உங்கள் IP-க்கு மட்டும் TCP 22 திறக்கவும். கணக்கு முழுவதும் மாதத்திற்கு அதிகபட்சம் 2 OCPU மற்றும் 12 GB RAM அளவுக்கு A1 ஒதுக்கீடு உண்டு. தொடக்க வட்டும் தொகுதி வட்டுகளும் சேர்ந்து 200 GB பகிர்கின்றன.

Oracle E2 Micro ஒரே கிடைப்புப் பகுதிக்குள் மட்டுமே இருக்கலாம். A1 இடமில்லையெனில் Fault Domain தேர்வைத் தானியங்கியாக வைத்துச் சிறிய VM அல்லது முதன்மைப் பகுதியில் வேறு தகுதியுள்ள கிடைப்புப் பகுதியைத் தேருங்கள் அல்லது காத்திருங்கள். PAYG வரம்புகளையும் ஆதரவையும் மாற்றலாம். இடம் உறுதியில்லை, கட்டணம் வரலாம்.

[இலவச ஒதுக்கீடுகள் · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. கணினியில் தொகுப்பைத் தயாரிக்கவும்

ZIP-ஐப் பிரித்து `Cargo.toml` உள்ள கோப்புறையில் முனையத்தைத் திறக்கவும். உங்கள் வழங்குநருக்குரிய கட்டளைகளை மட்டும் ஒவ்வொன்றாக இயக்கவும். Windows-இல் `py` பயன்படுத்தலாம். தோன்றும் SHA-256 மதிப்பைச் சேமிக்கவும். OceanoHub Lite (Rust) தொகுப்பில் உள்ளது.

[ZIP பதிவிறக்கம் · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

`PROJECT_ID`, `VM`, `ZONE` இடங்களில் திட்ட அடையாளம், இயந்திரப் பெயர், மண்டலம் ஆகியவற்றை இடவும். Oracle-இல் `KEY` என்பது தனிப்பட்ட SSH விசையின் பாதை, `HOST` என்பது சேவையக IP.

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

## 2. VM-இல் நிறுவவும்

SSH அமர்வில் கட்டமைப்பையும் அனுப்பிய கோப்பையும் சரிபார்க்கவும்.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

கணினியில் உள்ள SHA-256 மதிப்பு வேறுபட்டால் நிறுத்தவும். பொருந்தினால் புதிய கோப்புறையில் நிறுவி **OK** வந்ததை உறுதிப்படுத்தவும்.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. தனிப்பட்ட பலகையைத் திறக்கவும்

கணினியின் இரண்டாவது முனையத்தில் உரிய சுரங்கத்தைத் திறந்து வைக்கவும். 3420, 8080 போர்ட்களை இணையத்துக்குத் திறக்க வேண்டாம். கீழுள்ள இணைப்புகள் SSH வழியே VM-ஐ அணுகும்.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [தளத்தைத் திற](http://127.0.0.1:8080)

## 4. வெளியிடவும் மீட்டெடுக்கவும்

தனிப்பட்ட SSH முனையத்தில் `sudo cat /var/lib/oceanohub/admin.key` மூலம் எழுதும் விசையைப் பெறவும். பதிப்புக்குப் பெயரிட்டு, மூலத்தில் `index.html` உள்ள பொதுக் கோப்புறையைத் தேர்ந்தெடுத்து விசையால் உறுதிப்படுத்தவும். ரகசியங்களைப் பதிவேற்ற வேண்டாம். பதிப்புக்கு 1,000 கோப்புகள் மற்றும் 8 MiB வரை அனுமதி. மாதிரிக்குத் திரும்ப `inicio` இயக்கவும்.

| Português (Brasil) | தமிழ் |
| --- | --- |
| Nova publicação | புதிய வெளியீடு |
| Abrir site | தளத்தைத் திற |
| Ativar | செயல்படுத்து |
| Domínio e HTTPS | டொமைன் மற்றும் HTTPS |
| Planejador de VM | VM திட்டமிடல் |
| Idioma | மொழி |
| Automático | தானியங்கி |

<a id="https"></a>

## 5. HTTPS வழியே தளத்தை வழங்கவும்

பார்வையாளர்களுக்கான பொதுப் பாதையின் செலவைப் பார்க்கவும். பொது முகவரிக்கு DNS அமைத்து தளத்துக்கு TCP 80, 443 மட்டும் திறக்கவும். Caddy நிறுவி Caddyfile-இல் `site.example.org` என்பதற்கு உங்கள் டொமைனை இடவும். பலகையை SSH வழியே மட்டுமே அணுகவும்.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

புதுப்பிக்கும் முன் `/var/lib/oceanohub` நகலைத் தனிப்பட்ட இடத்தில் வைக்கவும். முடிவில் வட்டுகள், ஒதுக்கிய IP மற்றும் கட்டணத்தைப் பார்க்கவும். VM-ஐ நிறுத்திய பிறகும் சில சேவைகளுக்கு கட்டணம் வரலாம்.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
