# OceanoHub Community · Kiswahili

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Kipangaji cha VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Picha za skrini](../GALERIA.md) · [MIT](../../LICENSE) · [Kikokotoo cha nje ya mtandao](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Pakua Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Sakinisha](../WORDPRESS.md) · [Faili · SFTP](../FILES.md)

Tovuti / Blogu · 1 GiB · Duka · 2 GiB. Andaa mashine pepe mara moja kupitia SSH. Kumbukumbu ni makadirio. Angalia gharama kabla ya kuongeza rasilimali.

OceanoHub Community ni toleo la Lite la [OceanoHub](https://oceanohub.com/) linalopatikana bila malipo na lenye msimbo wazi. Msimbo wa toleo kamili unabaki wa faragha. Unaweza kuboresha toleo hili la Rust na [kupendekeza mabadiliko](../../CONTRIBUTING.md).

## Endesha tovuti tuli kwenye mashine ndogo ya wingu

Chagua mtoa huduma mmoja. Msimamizi mmoja huendesha tovuti moja yenye hadi matoleo 24 kwenye VM. Fungua dashibodi ya faragha kutoka kompyutani kupitia njia ya SSH. Huduma itaendelea hata ukifunga njia hiyo.

> Programu ni bure kwa leseni ya MIT. Salio la majaribio linaisha muda wake. Kagua matumizi ya akaunti nzima na gharama za diski, IP na data. Tahadhari ya bajeti pekee haizuii gharama.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Kwa E2 tunapendekeza Google. Jisajili, unda mradi wenye akaunti ya malipo na uwashe Compute Engine na IAP. Chagua VM moja katika us-central1, us-east1 au us-west1 bila IPv4 ya nje, NAT wala kisawazisha mzigo. Ruhusu TCP 22 kwenye VM hii kutoka 35.235.240.0/20 pekee. Mpe msimamizi ruhusa za njia ya IAP na SSH. Baada ya majaribio utahitaji akaunti hai ya malipo. Kiwango cha mwezi kwa akaunti nzima ni saa za VM moja, diski ya kawaida ya GB 30 kwa mwezi na GB 1 ya data kutoka Amerika Kaskazini kwenda maeneo yanayostahili isipokuwa China na Australia.

[Viwango vya bure · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Kwa Arm jisajili Oracle, chagua eneo la nyumbani na toleo la Ubuntu linalostahili, kisha ongeza ufunguo wako wa umma wa SSH. Kwa SSH ya moja kwa moja kagua bei ya IP ya umma na uruhusu TCP 22 kutoka IP yako pekee. Akaunti nzima hushiriki kiwango cha A1 cha hadi OCPU 2 na RAM ya GB 12 kwa mwezi. Diski za kuwasha mfumo na hifadhi ya bloku hushiriki GB 200.

Oracle E2 Micro inaweza kupatikana katika kikoa kimoja tu cha upatikanaji. A1 ikikosa nafasi, acha mfumo uchague Fault Domain, jaribu VM ndogo au kikoa kingine kinachostahili katika eneo lako, au subiri. PAYG inaweza kubadili vikomo na usaidizi, lakini haihakikishi nafasi na inaweza kutoza ada.

[Viwango vya bure · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Andaa kifurushi kwenye kompyuta

Fungua ZIP na uanzishe terminali kwenye folda yenye `Cargo.toml`. Tekeleza amri za mtoa huduma wako tu, moja baada ya nyingine. Katika Windows unaweza kutumia `py`. Hifadhi thamani ya SHA-256. Kifurushi kina OceanoHub Lite (Rust).

[Pakua ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Badilisha `PROJECT_ID`, `VM` na `ZONE` kwa kitambulisho cha mradi, jina la mashine na kanda. Kwa Oracle weka njia ya ufunguo binafsi wa SSH badala ya `KEY` na IP ya seva badala ya `HOST`.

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

## 2. Sakinisha kwenye VM

Kagua usanifu wa mashine na faili uliyotuma kupitia SSH.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Simama ikiwa SHA-256 inatofautiana na ya kompyuta. Ikilingana, sakinisha katika folda mpya na uhakikishe unaona **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Fungua dashibodi ya faragha

Acha njia ya SSH inayofaa ikifanya kazi katika terminali ya pili kwenye kompyuta. Usifungue milango 3420 na 8080 kwa intaneti. Viungo vifuatavyo vinafikia VM kupitia SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Fungua tovuti](http://127.0.0.1:8080)

## 4. Chapisha na urejeshe

Soma ufunguo kupitia `sudo cat /var/lib/oceanohub/admin.key` katika terminali binafsi ya SSH. Lipe toleo jina, chagua folda ya umma yenye `index.html` kwenye mzizi na uthibitishe kwa ufunguo. Usipakie siri. Kila toleo lina kikomo cha faili 1,000 na 8 MiB. Washa `inicio` kurudisha mfano.

| Português (Brasil) | Kiswahili |
| --- | --- |
| Nova publicação | Toleo jipya |
| Abrir site | Fungua tovuti |
| Ativar | Washa |
| Domínio e HTTPS | Kikoa na HTTPS |
| Planejador de VM | Kipangaji cha VM |
| Idioma | Lugha |
| Automático | Otomatiki |

<a id="https"></a>

## 5. Toa huduma kupitia HTTPS

Kagua gharama ya njia ya umma kwa wageni. Elekeza DNS kwenye anwani ya umma, fungua TCP 80 na 443 pekee kwa tovuti, sakinisha Caddy na ubadilishe `site.example.org` kwa kikoa chako katika Caddyfile. Linda dashibodi kupitia SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Kabla ya kusasisha, hifadhi nakala binafsi ya `/var/lib/oceanohub`. Ukimaliza, kagua diski, IP zilizohifadhiwa na bili. Baadhi ya gharama huendelea hata baada ya kusimamisha VM.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
