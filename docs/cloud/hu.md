# OceanoHub Community · Magyar

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM-tervező](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Képernyőképek](../GALERIA.md) · [MIT](../../LICENSE) · [Offline tervező](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Letöltés Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Telepítés](../WORDPRESS.md) · [Fájlok · SFTP](../FILES.md)

Weboldal / Blog · 1 GiB · Webáruház · 2 GiB. Készítse elő a virtuális gépet egyszer SSH-n. A memóriaigény becslés. Bővítés előtt ellenőrizze a költségeket.

Az OceanoHub Community az [OceanoHub](https://oceanohub.com/) ingyenes, nyílt forráskódú Lite kiadása. A teljes verzió forráskódja zárt marad. A Rust nyelven írt kiadást továbbfejlesztheti, és [módosításokat javasolhat](../../CONTRIBUTING.md).

## Statikus webhely futtatása kis felhőbeli virtuális gépen

Válassz egy szolgáltatót. Egy üzemeltető egy webhelyet és legfeljebb 24 verziót kezelhet a gépen. A privát vezérlőpultot SSH-alagúton keresztül nyithatod meg a számítógépedről. A szolgáltatás az alagút bezárása után is fut.

> Az MIT-licencű szoftver ingyenes. A próbaidőszak jóváírásai lejárnak. Ellenőrizd a teljes fiók használatát, a lemezek, az IP-címek és az adatforgalom díját. A költségkeret értesítése önmagában nem állítja le a költést.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2-höz a Google szolgáltatását javasoljuk. Regisztrálj, hozz létre számlázással rendelkező projektet, majd kapcsold be a Compute Engine és az IAP szolgáltatást. Egy gépet válassz a us-central1, us-east1 vagy us-west1 régióban, külső IPv4, NAT és terheléselosztó nélkül. Csak a 35.235.240.0/20 tartományból engedélyezd a TCP 22 elérését ezen a gépen. Adj jogosultságot az IAP-alagúthoz és az SSH-hoz. A próba után aktív számlázási fiók kell. A közös havi keret egy gép üzemideje, 30 GB-hónap normál lemez és 1 GB kimenő adat Észak-Amerikából a jogosult célokhoz Kína és Ausztrália kivételével.

[Ingyenes keretek · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm esetén regisztrálj az Oracle-nél, válaszd ki az otthoni régiót és egy jogosult Ubuntu-lemezképet, majd add meg a nyilvános SSH-kulcsodat. Közvetlen SSH-hoz ellenőrizd a nyilvános IP árát, és csak a saját IP-címedről engedélyezd a TCP 22-t. A teljes fiók havi A1-kerete legfeljebb 2 OCPU és 12 GB RAM folyamatos használatának felel meg. A rendszerindító és blokkos kötetek együtt 200 GB-ot használhatnak.

Az Oracle E2 Micro egyetlen rendelkezésre állási tartományra korlátozódhat. Ha nincs A1-kapacitás, hagyd automatikuson a hibatartomány kiválasztását, próbálj kisebb gépet vagy másik jogosult tartományt az otthoni régióban, vagy várj. A PAYG módosíthatja a korlátokat és a támogatást, de nem garantál kapacitást és költséggel járhat.

[Ingyenes keretek · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Előkészítés a számítógépen

Csomagold ki a ZIP-et és nyiss terminált a `Cargo.toml` mappájában. Csak a választott szolgáltató parancsait futtasd egyesével. Windowson a `py` is használható. Mentsd el a kiírt SHA-256 értéket. A csomag tartalmazza a OceanoHub Lite programot (Rust).

[ZIP letöltése · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

A `PROJECT_ID`, `VM` és `ZONE` helyére a projektazonosító, a példány neve és a zóna kerül. Az Oracle-nél a `KEY` a titkos SSH-kulcs elérési útja, a `HOST` a kiszolgáló IP-címe.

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

## 2. Telepítés a virtuális gépen

SSH-n keresztül ellenőrizd az architektúrát és az átküldött fájlt.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Ha az SHA-256 eltér a helyi értéktől, állj meg. Egyezés esetén telepíts új könyvtárba, és keresd az **OK** üzenetet.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. A privát vezérlőpult megnyitása

A második helyi terminálban hagyd futni a megfelelő alagutat. A 3420-as és 8080-as port maradjon zárva az internet felől. Az alábbi hivatkozások SSH-n érik el a gépet.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Webhely megnyitása](http://127.0.0.1:8080)

## 4. Közzététel és visszaállítás

Privát SSH-terminálban a `sudo cat /var/lib/oceanohub/admin.key` paranccsal olvasd ki az írási kulcsot. Adj nevet a verziónak, válassz nyilvános mappát a gyökerében `index.html` fájllal, majd erősítsd meg a kulccsal. Ne tölts fel titkokat. Verziónként 1 000 fájl és 8 MiB a határ. A mintához aktiváld az `inicio` verziót.

| Português (Brasil) | Magyar |
| --- | --- |
| Nova publicação | Új kiadás |
| Abrir site | Webhely megnyitása |
| Ativar | Aktiválás |
| Domínio e HTTPS | Domain és HTTPS |
| Planejador de VM | VM-tervező |
| Idioma | Nyelv |
| Automático | Automatikus |

<a id="https"></a>

## 5. HTTPS a látogatóknak

Ellenőrizd a nyilvános elérés költségét. A DNS mutasson a nyilvános címre. A webhelyhez csak a TCP 80 és 443 portot nyisd meg, telepítsd a Caddyt és a Caddyfile-ban cseréld a `site.example.org` címet saját domainedre. A panel maradjon SSH mögött.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Frissítés előtt mentsd el privát helyre a `/var/lib/oceanohub` másolatát. A végén nézd át a lemezeket, a lefoglalt IP-ket és a számlázást. A gép leállítása után is maradhatnak fizetős erőforrások.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
