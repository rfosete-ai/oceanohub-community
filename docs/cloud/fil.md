# OceanoHub Community · Filipino

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Tagaplano ng VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Mga larawan](../GALERIA.md) · [MIT](../../LICENSE) · [Offline na tagaplano](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · I-download Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [I-install](../WORDPRESS.md) · [Mga file · SFTP](../FILES.md)

Website / Blog · 1 GiB · Tindahan · 2 GiB. Ihanda ang VM nang isang beses sa SSH. Tantiya ang memorya. Suriin ang gastos bago magdagdag ng mga resource.

Ang OceanoHub Community ang libre at open source na edisyong Lite ng [OceanoHub](https://oceanohub.com/). Nananatiling pribado ang code ng buong bersyon. Maaari mong pagbutihin ang edisyong ito na nakasulat sa Rust at [magmungkahi ng mga pagbabago](../../CONTRIBUTING.md).

## Mag-host ng static na website sa maliit na cloud VM

Pumili ng isang provider. Isang tagapangasiwa ang namamahala sa isang site at hanggang 24 na bersiyon sa VM. Buksan ang pribadong panel mula sa computer gamit ang SSH tunnel. Patuloy ang serbisyo kahit isara ang tunnel.

> Libre ang software sa ilalim ng lisensiyang MIT. May takdang petsa ang trial credits. Suriin ang paggamit ng buong account at singil sa disk, IP at trapiko. Hindi awtomatikong pinipigil ng babala sa badyet ang gastos.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Para sa E2, inirerekomenda ang Google. Magparehistro, gumawa ng proyektong may billing at i-enable ang Compute Engine at IAP. Pumili ng isang VM sa us-central1, us-east1 o us-west1. Huwag gumamit ng external IPv4, NAT o load balancer. Payagan lang ang TCP 22 mula sa 35.235.240.0/20 papunta sa VM na ito. Ibigay ang pahintulot sa IAP tunnel at SSH. Kailangan ng aktibong billing account pagkatapos ng trial. Pinaghahatian buwan-buwan ang oras ng isang VM, 30 GB-buwan ng standard disk at 1 GB na palabas mula sa Hilagang Amerika patungo sa mga sakop na destinasyon maliban sa China at Australia.

[Libreng quota · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Para sa Arm, magparehistro sa Oracle at piliin ang home region. Gumamit ng sakop na Ubuntu image at idagdag ang pampublikong SSH key. Para sa direktang SSH, tingnan ang presyo ng pampublikong IP at limitahan ang TCP 22 sa sarili mong IP. Ang pinagsamang buwanang limitasyon sa A1 ay hanggang 2 OCPU at 12 GB RAM. Pinaghahatian ng mga boot at block volume ang 200 GB.

Maaaring sa isang availability domain lang may Oracle E2 Micro. Kung puno ang A1, hayaang awtomatiko ang fault domain. Subukan ang mas maliit na VM, ibang sakop na domain sa home region o maghintay. Maaaring magbago ang limitasyon at suporta sa PAYG, pero walang garantiyang may kapasidad at posibleng may singil.

[Libreng quota · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Maghanda sa computer

I-extract ang ZIP at magbukas ng terminal sa folder ng `Cargo.toml`. Isa-isang patakbuhin ang mga utos ng piniling provider lamang. Maaaring gamitin ang `py` sa Windows. Itabi ang SHA-256 na lumabas. Kasama sa pakete ang OceanoHub Lite (Rust).

[I-download ang ZIP · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

Palitan ang `PROJECT_ID`, `VM` at `ZONE` ng project ID, pangalan ng instance at zone. Sa Oracle, ang `KEY` ay lokasyon ng pribadong SSH key at ang `HOST` ay IP ng server.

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

## 2. Mag-install sa VM

Suriin ang arkitektura at ipinadalang file sa SSH session.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

Huminto kung iba ang SHA-256 sa nasa computer. Kung magkapareho, mag-install sa bagong folder at hanapin ang **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Buksan ang pribadong panel

Panatilihing bukas ang tamang tunnel sa pangalawang terminal ng computer. Huwag ilantad sa internet ang mga port 3420 at 8080. Dumaraan sa SSH ang mga link sa ibaba.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Buksan ang site](http://127.0.0.1:8080)

## 4. Maglathala at bumalik sa dating bersiyon

Kunin ang susi gamit ang `sudo cat /var/lib/oceanohub/admin.key` sa pribadong SSH terminal. Pangalanan ang bersiyon sa panel, piliin ang folder ng pampublikong file na may `index.html` sa itaas na antas at kumpirmahin gamit ang susi. Huwag mag-upload ng lihim na datos. Hanggang 1,000 file at 8 MiB bawat bersiyon. I-activate ang `inicio` para ibalik ang halimbawa.

| Português (Brasil) | Filipino |
| --- | --- |
| Nova publicação | Bagong bersyon |
| Abrir site | Buksan ang site |
| Ativar | I-activate |
| Domínio e HTTPS | Domain at HTTPS |
| Planejador de VM | Tagaplano ng VM |
| Idioma | Wika |
| Automático | Awtomatiko |

<a id="https"></a>

## 5. Gumamit ng HTTPS para sa mga bisita

Alamin ang gastos ng pampublikong ruta. Ituro ang DNS sa pampublikong address, buksan lamang ang TCP 80 at 443 para sa site at i-install ang Caddy. Palitan ang `site.example.org` sa Caddyfile ng iyong domain. Panatilihin ang panel sa SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Bago mag-update, magtago ng pribadong kopya ng `/var/lib/oceanohub`. Kapag tapos na, suriin ang mga disk, nakareserbang IP at singil. Puwedeng may bayarin pa kahit nakahinto na ang VM.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
