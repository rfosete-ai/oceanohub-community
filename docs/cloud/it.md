# OceanoHub Community · Italiano

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Pianificatore VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Schermate](../GALERIA.md) · [MIT](../../LICENSE) · [Pianificatore offline](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Scarica Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Installa](../WORDPRESS.md) · [File · SFTP](../FILES.md)

Sito web / Blog · 1 GiB · Negozio · 2 GiB. Prepara la VM una sola volta via SSH. La memoria indicata è una stima. Controlla i costi prima di aggiungere risorse.

OceanoHub Community è l’edizione Lite gratuita e open source di [OceanoHub](https://oceanohub.com/). La versione completa rimane privata. Puoi migliorare questa edizione in Rust e [proporre modifiche](../../CONTRIBUTING.md).

## Ospitare un sito statico su una piccola VM nel cloud

Scegli un solo provider. Una persona gestisce un sito con un massimo di 24 versioni sulla VM. Un tunnel SSH consente di accedere al pannello privato dal computer. Il servizio rimane attivo quando chiudi il tunnel.

> Il software è gratuito con licenza MIT. I crediti di prova scadono. Verifica i consumi di tutto l’account e i costi di dischi, IP e traffico. Un avviso di budget da solo non blocca la spesa.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Per E2 consigliamo Google. Registrati, crea un progetto con fatturazione attiva e abilita Compute Engine e IAP. Usa una VM in us-central1, us-east1 o us-west1. Evita IPv4 esterno, NAT e bilanciatori. Consenti TCP 22 su questa VM solo da 35.235.240.0/20 e assegna all’operatore i permessi per il tunnel IAP e SSH. Dopo la prova serve un account di fatturazione attivo. La quota mensile condivisa copre le ore di una VM, 30 GB-mese di disco standard e 1 GB in uscita dal Nord America verso destinazioni ammesse, escluse Cina e Australia.

[Quote gratuite · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Per Arm registrati su Oracle e scegli la regione principale. Usa un’immagine Ubuntu idonea e aggiungi la chiave SSH pubblica. Per SSH diretto controlla il costo dell’IP pubblico e limita TCP 22 al tuo IP. La quota A1 mensile consente fino a 2 OCPU e 12 GB di RAM per l’intero account. I volumi di avvio e a blocchi condividono 200 GB.

La E2 Micro di Oracle può essere limitata a un solo dominio di disponibilità. Se manca capacità A1, lascia automatica la scelta del dominio di guasto, prova una VM più piccola o un altro dominio ammesso nella regione principale, oppure attendi. PAYG può cambiare i limiti e l’assistenza, ma non garantisce capacità e può generare addebiti.

[Quote gratuite · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Prepara il pacchetto sul computer

Estrai lo ZIP e apri un terminale nella cartella con `Cargo.toml`. Esegui solo i comandi del provider scelto, uno alla volta. Su Windows puoi usare `py`. Conserva il valore SHA-256 mostrato. Il pacchetto include OceanoHub Lite (Rust).

[Scarica ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Sostituisci `PROJECT_ID`, `VM` e `ZONE` con ID progetto, nome dell’istanza e zona. Per Oracle usa il percorso della chiave SSH privata per `KEY` e l’IP del server per `HOST`.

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

## 2. Installa sulla VM

Controlla architettura e file nella sessione SSH.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Se il valore SHA-256 è diverso da quello sul computer, fermati. Se coincide, installa in una nuova cartella e verifica che appaia **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Apri il pannello privato

Lascia aperto il tunnel corrispondente in un secondo terminale sul computer. Tieni le porte 3420 e 8080 chiuse a Internet. I link seguenti accedono alla VM tramite SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Apri sito](http://127.0.0.1:8080)

## 4. Pubblica e ripristina

In un terminale SSH privato leggi la chiave con `sudo cat /var/lib/oceanohub/admin.key`. Nel pannello dai un nome alla versione, seleziona una cartella pubblica con `index.html` alla radice e conferma con la chiave. Non caricare credenziali. Ogni versione può contenere fino a 1.000 file e 8 MiB. Attiva `inicio` per ripristinare l’esempio.

| Português (Brasil) | Italiano |
| --- | --- |
| Nova publicação | Nuova pubblicazione |
| Abrir site | Apri sito |
| Ativar | Attiva |
| Domínio e HTTPS | Dominio e HTTPS |
| Planejador de VM | Pianificatore VM |
| Idioma | Lingua |
| Automático | Automatica |

<a id="https"></a>

## 5. Servi il sito via HTTPS

Per i visitatori serve un percorso pubblico. Controlla i costi di rete, punta il DNS all’indirizzo pubblico, apri solo TCP 80 e 443 per il sito e installa Caddy. Nel Caddyfile sostituisci `site.example.org` con il tuo dominio. Mantieni il pannello accessibile solo tramite SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Prima degli aggiornamenti conserva una copia privata di `/var/lib/oceanohub`. Alla fine controlla dischi, IP riservati e fatturazione. Anche dopo l’arresto della VM alcune risorse possono generare costi.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
