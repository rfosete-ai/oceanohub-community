# OceanoHub Community · Čeština

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Plánovač VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Snímky obrazovky](../GALERIA.md) · [MIT](../../LICENSE) · [Offline plánovač](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Stáhnout Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Nainstalovat](../WORDPRESS.md) · [Soubory · SFTP](../FILES.md)

Web / Blog · 1 GiB · Obchod · 2 GiB. Jednou připravte virtuální stroj přes SSH. Údaj o paměti je odhad. Před rozšířením zdrojů ověřte cenu.

OceanoHub Community je bezplatná edice Lite projektu [OceanoHub](https://oceanohub.com/) s otevřeným zdrojovým kódem. Zdrojový kód plné verze zůstává soukromý. Tuto edici v jazyce Rust můžete vylepšovat a [navrhovat změny](../../CONTRIBUTING.md).

## Provoz statického webu na malém virtuálním serveru

Vyberte jednoho poskytovatele. Jeden správce může na serveru spravovat jeden web a až 24 verzí. Soukromý panel otevřete na počítači přes tunel SSH. Po zavření tunelu služba běží dál.

> Software je zdarma pod licencí MIT. Zkušební kredit vyprší. Zkontrolujte využití celého účtu a ceny disků, IP adres a přenosů. Samotné upozornění na rozpočet nezastaví účtování.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Pro E2 doporučujeme Google. Zaregistrujte se, vytvořte projekt s fakturací a zapněte Compute Engine a IAP. Vyberte jednu VM v us-central1, us-east1 nebo us-west1 bez externí IPv4, NAT či vyrovnávání zátěže. Na této VM povolte TCP 22 jen z 35.235.240.0/20 a přidělte práva pro tunel IAP a SSH. Po zkoušce potřebujete aktivní fakturační účet. Společný měsíční limit zahrnuje hodiny jedné VM, 30 GB-měsíců standardního disku a 1 GB dat ze Severní Ameriky do způsobilých cílů kromě Číny a Austrálie.

[Bezplatné limity · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Pro Arm se zaregistrujte u Oracle, zvolte domovský region, vhodný obraz Ubuntu a přidejte veřejný klíč SSH. U přímého SSH ověřte cenu veřejné IP a omezte TCP 22 na svou IP. Sdílený měsíční limit A1 odpovídá nejvýše 2 OCPU a 12 GB RAM. Spouštěcí a blokové svazky sdílejí 200 GB.

Oracle může E2 Micro nabízet jen v jedné doméně dostupnosti. Pokud není kapacita A1, ponechte automatickou volbu poruchové domény, zkuste menší VM, jinou způsobilou doménu dostupnosti v domovském regionu nebo počkejte. PAYG může změnit limity a podporu, ale nezaručuje kapacitu a může vést k poplatkům.

[Bezplatné limity · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Příprava na počítači

Rozbalte ZIP, otevřete terminál ve složce s `Cargo.toml` a spusťte postupně jen příkazy pro svého poskytovatele. Ve Windows lze použít `py`. Uložte zobrazený otisk SHA-256. Balíček obsahuje OceanoHub Lite (Rust).

[Stáhnout ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Nahraďte `PROJECT_ID`, `VM` a `ZONE` identifikátorem projektu, názvem instance a zónou. U Oracle místo `KEY` zadejte cestu k soukromému klíči SSH a místo `HOST` IP serveru.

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

## 2. Instalace na VM

V relaci SSH zkontrolujte architekturu a přenesený soubor.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Pokud se SHA-256 liší od hodnoty na počítači, zastavte. Při shodě instalujte do nové složky a ověřte výpis **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Otevření soukromého panelu

Nechte ve druhém terminálu počítače běžet příslušný tunel. Porty 3420 a 8080 neotvírejte do internetu. Odkazy níže vedou přes SSH na VM.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Otevřít web](http://127.0.0.1:8080)

## 4. Zveřejnění a obnovení

V soukromém terminálu SSH načtěte klíč pomocí `sudo cat /var/lib/oceanohub/admin.key`. Pojmenujte verzi, vyberte veřejnou složku se souborem `index.html` v kořeni a potvrďte klíčem. Nenahrávejte přihlašovací údaje. Limit verze je 1 000 souborů a 8 MiB. Aktivací `inicio` obnovíte ukázku.

| Português (Brasil) | Čeština |
| --- | --- |
| Nova publicação | Nová verze |
| Abrir site | Otevřít web |
| Ativar | Aktivovat |
| Domínio e HTTPS | Doména a HTTPS |
| Planejador de VM | Plánovač VM |
| Idioma | Jazyk |
| Automático | Automaticky |

<a id="https"></a>

## 5. Přístup přes HTTPS

Zkontrolujte cenu veřejného připojení. Nasměrujte DNS na veřejnou adresu, pro web povolte pouze TCP 80 a 443 a nainstalujte Caddy. V Caddyfile nahraďte `site.example.org` vlastní doménou. Panel ponechte za SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Před aktualizací uložte soukromou kopii `/var/lib/oceanohub`. Po skončení zkontrolujte disky, rezervované IP a fakturaci. I po vypnutí VM mohou zbýt placené prostředky.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
