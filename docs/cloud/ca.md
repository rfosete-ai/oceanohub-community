# OceanoHub Community · Català

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Planificador de VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Captures](../GALERIA.md) · [MIT](../../LICENSE) · [Planificador fora de línia](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · Baixa Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Instal·la](../WORDPRESS.md) · [Fitxers · SFTP](../FILES.md)

Lloc web / Blog · 1 GiB · Botiga · 2 GiB. Prepara la VM una vegada per SSH. La memòria és una estimació. Comprova els costos abans d’ampliar els recursos.

OceanoHub Community és l’edició Lite gratuïta i de codi obert d’[OceanoHub](https://oceanohub.com/). El codi de la versió completa continua sent privat. Pots millorar aquesta edició escrita en Rust i [proposar canvis](../../CONTRIBUTING.md).

## Allotja un lloc web estàtic en una màquina virtual petita

Tria un únic proveïdor. Una persona pot gestionar un lloc web i conservar fins a 24 versions a la màquina virtual. Obre el tauler privat des de l’ordinador amb un túnel SSH. El servei continua funcionant quan tanques el túnel.

> El programari és gratuït amb llicència MIT. Els crèdits de prova caduquen. Revisa el consum de tot el compte i el cost dels discs, les IP i el trànsit. Una alerta de pressupost per si sola no atura la despesa.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Per a E2 recomanem Google. Registra’t, crea un projecte amb facturació activa i habilita Compute Engine i IAP. Tria una sola màquina a us-central1, us-east1 o us-west1, sense IPv4 externa, NAT ni equilibrador de càrrega. Permet TCP 22 només des de 35.235.240.0/20 cap a aquesta màquina i dona permisos de túnel IAP i SSH a l’administrador. Després de la prova cal un compte de facturació actiu. La quota mensual compartida cobreix les hores d’una màquina, 30 GB-mes de disc estàndard i 1 GB de sortida des de l’Amèrica del Nord cap a destinacions admeses, excepte la Xina i Austràlia.

[Quotes gratuïtes · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Per a Arm, registra’t a Oracle, tria la regió principal i una imatge Ubuntu apta i afegeix la clau SSH pública. Per a SSH directe, comprova el preu de la IP pública i limita TCP 22 a la teva IP. La quota A1 del compte equival com a màxim a 2 OCPU i 12 GB de RAM durant el mes. Els volums d’arrencada i de blocs comparteixen 200 GB.

Oracle pot limitar E2 Micro a un sol domini de disponibilitat. Si falta capacitat A1, deixa el domini de fallada en mode automàtic, prova una màquina més petita o un altre domini de disponibilitat admès dins la regió principal, o espera. PAYG pot canviar els límits i el suport, però no garanteix capacitat i pot generar càrrecs.

[Quotes gratuïtes · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Prepara el paquet a l’ordinador

Descomprimeix el ZIP i obre un terminal a la carpeta de `Cargo.toml`. Executa només les ordres del proveïdor triat, una per una. Al Windows pots fer servir `py`. Desa el valor SHA-256 que apareix. El paquet inclou OceanoHub Lite (Rust).

[Baixa el ZIP · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

Substitueix `PROJECT_ID`, `VM` i `ZONE` per l’identificador del projecte, el nom de la instància i la zona. A Oracle fes servir el camí de la clau SSH privada per a `KEY` i la IP del servidor per a `HOST`.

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

## 2. Instal·la a la màquina virtual

Comprova l’arquitectura i el fitxer rebut a la sessió SSH.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

Si el valor SHA-256 difereix del de l’ordinador, atura’t. Si coincideixen, instal·la en una carpeta nova i comprova que aparegui **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Obre el tauler privat

Mantén obert el túnel corresponent en un segon terminal de l’ordinador. No exposis els ports 3420 i 8080 a internet. Els enllaços següents accedeixen a la màquina per SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Obre el lloc](http://127.0.0.1:8080)

## 4. Publica i restaura

Llegeix la clau d’escriptura amb `sudo cat /var/lib/oceanohub/admin.key` en un terminal SSH privat. Posa nom a la versió, tria una carpeta pública amb `index.html` a l’arrel i confirma amb la clau. No hi pugis credencials. Cada versió admet 1.000 fitxers i 8 MiB. Activa `inicio` per recuperar l’exemple.

| Português (Brasil) | Català |
| --- | --- |
| Nova publicação | Nova publicació |
| Abrir site | Obre el lloc web |
| Ativar | Activa |
| Domínio e HTTPS | Domini i HTTPS |
| Planejador de VM | Planificador de VM |
| Idioma | Idioma |
| Automático | Automàtic |

<a id="https"></a>

## 5. Ofereix el lloc per HTTPS

Comprova el cost de la ruta pública. Apunta el DNS a l’adreça pública, obre només TCP 80 i 443 per al lloc i instal·la Caddy. Al Caddyfile substitueix `site.example.org` pel teu domini. Mantén el tauler darrere d’SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Abans d’actualitzar, desa una còpia privada de `/var/lib/oceanohub`. En acabar, revisa els discs, les IP reservades i la facturació. Aturar la màquina pot deixar recursos de pagament.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
