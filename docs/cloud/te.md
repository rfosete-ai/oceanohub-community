# OceanoHub Community · తెలుగు

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM ప్రణాళిక](https://oceanohub.com/apps/oceanohub-community/planejador/) · [స్క్రీన్‌షాట్‌లు](../GALERIA.md) · [MIT](../../LICENSE) · [ఆఫ్‌లైన్ ప్రణాళిక సాధనం](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · డౌన్‌లోడ్ Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [ఇన్‌స్టాల్ చేయండి](../WORDPRESS.md) · [ఫైళ్లు · SFTP](../FILES.md)

వెబ్‌సైట్ / బ్లాగ్ · 1 GiB · దుకాణం · 2 GiB. SSH ద్వారా ఒకసారి VM సిద్ధం చేయండి. మెమరీ ఒక అంచనా. వనరులు పెంచే ముందు ఖర్చు చూడండి.

OceanoHub Community అనేది [OceanoHub](https://oceanohub.com/) యొక్క ఉచిత ఓపెన్ సోర్స్ Lite ఎడిషన్. పూర్తి వెర్షన్ కోడ్ ప్రైవేట్‌గా ఉంటుంది. Rustలో రాసిన ఈ ఎడిషన్‌ను మెరుగుపరచి [మార్పులను సూచించవచ్చు](../../CONTRIBUTING.md).

## చిన్న క్లౌడ్ VMలో స్థిరమైన వెబ్‌సైట్‌ను నడపండి

ఒక సేవాదారుని ఎంచుకోండి. ఒక నిర్వాహకుడు ఒక VMలో ఒక సైట్‌ను నిర్వహించి 24 సంస్కరణల వరకు ఉంచుకోవచ్చు. కంప్యూటర్ నుంచి SSH టన్నెల్ ద్వారా ప్రైవేట్ ప్యానెల్ తెరవండి. టన్నెల్ మూసినా సేవ కొనసాగుతుంది.

> MIT లైసెన్స్‌తో సాఫ్ట్‌వేర్ ఉచితం. ట్రయల్ క్రెడిట్లకు గడువు ఉంటుంది. మొత్తం ఖాతా వినియోగం, డిస్క్, IP, ట్రాఫిక్ ధరలు చూడండి. బడ్జెట్ హెచ్చరిక ఒక్కటే ఖర్చును ఆపదు.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2 కోసం Google సిఫార్సు చేస్తున్నాం. నమోదు చేసుకుని బిల్లింగ్ ఉన్న ప్రాజెక్టు సృష్టించండి. Compute Engine, IAP ప్రారంభించండి. us-central1, us-east1 లేదా us-west1లో ఒక VM ఎంచుకోండి. బాహ్య IPv4, NAT, లోడ్ బ్యాలెన్సర్ వద్దు. ఈ VMకు 35.235.240.0/20 నుంచి మాత్రమే TCP 22 అనుమతించండి. నిర్వాహకుడికి IAP టన్నెల్, SSH అనుమతులు ఇవ్వండి. ట్రయల్ తర్వాత క్రియాశీల బిల్లింగ్ ఖాతా అవసరం. నెలవారీ ఉమ్మడి పరిమితి ఒక VM పని గంటలు, 30 GB-నెల ప్రామాణిక డిస్క్, ఉత్తర అమెరికా నుంచి చైనా, ఆస్ట్రేలియా మినహా అర్హమైన ప్రాంతాలకు 1 GB డేటా బదిలీ.

[ఉచిత పరిమితులు · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm కోసం Oracleలో నమోదు చేసి ప్రధాన ప్రాంతాన్ని ఎంచుకోండి. అర్హమైన Ubuntu ఇమేజ్‌తో పాటు పబ్లిక్ SSH కీని జోడించండి. నేరుగా SSH వాడితే పబ్లిక్ IP ధర చూసి, మీ IPకి మాత్రమే TCP 22 అనుమతించండి. ఖాతా మొత్తానికి A1 నెలవారీ కోటా గరిష్ఠంగా 2 OCPU, 12 GB RAMకు సమానం. బూట్, బ్లాక్ వాల్యూమ్‌లకు కలిపి 200 GB.

Oracle E2 Micro ఒకే లభ్యత డొమైన్‌కు పరిమితం కావచ్చు. A1 అందుబాటులో లేకపోతే Fault Domain ఎంపికను ఆటోమేటిక్‌గా ఉంచండి. చిన్న VM, ప్రధాన ప్రాంతంలోని మరో అర్హమైన డొమైన్ ప్రయత్నించండి లేదా వేచి ఉండండి. PAYGతో పరిమితులు, మద్దతు మారవచ్చు. లభ్యతకు హామీ లేదు, ఛార్జీలు రావచ్చు.

[ఉచిత పరిమితులు · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. కంప్యూటర్‌లో సిద్ధం చేయండి

ZIP విప్పి `Cargo.toml` ఉన్న ఫోల్డర్‌లో టెర్మినల్ తెరవండి. మీ సేవాదారు ఆదేశాలను మాత్రమే ఒక్కొక్కటిగా అమలు చేయండి. Windowsలో `py` వాడవచ్చు. చూపిన SHA-256 దాచుకోండి. ప్యాకేజీలో OceanoHub Lite (Rust) ఉంది.

[ZIP డౌన్‌లోడ్ · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

`PROJECT_ID`, `VM`, `ZONE` స్థానాల్లో ప్రాజెక్టు ID, ఇన్‌స్టాన్స్ పేరు, జోన్ ఇవ్వండి. Oracleలో `KEY` స్థానంలో ప్రైవేట్ SSH కీ పాత్, `HOST` స్థానంలో సర్వర్ IP ఇవ్వండి.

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

## 2. VMలో ఇన్‌స్టాల్ చేయండి

SSH సెషన్‌లో నిర్మాణం, పంపిన ఫైల్ తనిఖీ చేయండి.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

కంప్యూటర్‌లోని SHA-256తో సరిపోలకపోతే ఆపండి. సరిపోతే కొత్త ఫోల్డర్‌లో ఇన్‌స్టాల్ చేసి **OK** వచ్చిందో చూడండి.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. ప్రైవేట్ ప్యానెల్ తెరవండి

కంప్యూటర్‌లో మరో టెర్మినల్‌లో సంబంధిత టన్నెల్ తెరిచి ఉంచండి. 3420, 8080 పోర్టులను ఇంటర్నెట్‌కు తెరవకండి. కింది లింకులు SSH ద్వారా VMకి చేరుతాయి.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [సైట్ తెరవండి](http://127.0.0.1:8080)

## 4. ప్రచురణ, పునరుద్ధరణ

ప్రైవేట్ SSH టెర్మినల్‌లో `sudo cat /var/lib/oceanohub/admin.key` తో రైట్ కీ పొందండి. సంస్కరణకు పేరు పెట్టి, మూలంలో `index.html` ఉన్న పబ్లిక్ ఫోల్డర్‌ను ఎంచుకుని కీతో నిర్ధారించండి. రహస్యాలు అప్‌లోడ్ చేయకండి. ప్రతి సంస్కరణకు 1,000 ఫైళ్లు, 8 MiB పరిమితి. నమూనా కోసం `inicio` ప్రారంభించండి.

| Português (Brasil) | తెలుగు |
| --- | --- |
| Nova publicação | కొత్త విడుదల |
| Abrir site | సైట్ తెరవండి |
| Ativar | సక్రియం చేయండి |
| Domínio e HTTPS | డొమైన్ మరియు HTTPS |
| Planejador de VM | VM ప్రణాళిక |
| Idioma | భాష |
| Automático | స్వయంచాలకం |

<a id="https"></a>

## 5. HTTPS ద్వారా సందర్శకులకు సైట్ అందించండి

పబ్లిక్ కనెక్షన్ ధర చూడండి. DNSను పబ్లిక్ చిరునామాకు మళ్లించండి. సైట్‌కు TCP 80, 443 మాత్రమే తెరవండి. Caddy ఇన్‌స్టాల్ చేసి Caddyfileలో `site.example.org` స్థానంలో మీ డొమైన్ ఇవ్వండి. ప్యానెల్‌ను SSH వెనుకే ఉంచండి.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

అప్‌డేట్‌కు ముందు `/var/lib/oceanohub` ప్రైవేట్ కాపీ ఉంచండి. పూర్తయ్యాక డిస్క్‌లు, రిజర్వ్ చేసిన IPలు, బిల్లు చూడండి. VM ఆపినా కొన్ని ఛార్జీలు కొనసాగవచ్చు.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
