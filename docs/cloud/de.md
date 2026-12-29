# OceanoHub Community · Deutsch

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM-Planer](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Bildschirmfotos](../GALERIA.md) · [MIT](../../LICENSE) · [Offline-Planer](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Herunterladen Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Installieren](../WORDPRESS.md) · [Dateien · SFTP](../FILES.md)

Website / Blog · 1 GiB · Shop · 2 GiB. Bereiten Sie die VM einmal per SSH vor. Der Speicherbedarf ist geschätzt. Prüfen Sie vor einer Erweiterung die Kosten.

OceanoHub Community ist die kostenlose, quelloffene Lite-Ausgabe von [OceanoHub](https://oceanohub.com/). Die Vollversion bleibt privat. Sie können diese Rust-Ausgabe verbessern und [Änderungen einreichen](../../CONTRIBUTING.md).

## Eine statische Website auf einer kleinen Cloud-VM betreiben

Wähle einen Anbieter. Eine Person verwaltet auf der VM eine Website mit bis zu 24 Versionen. Über einen SSH-Tunnel erreichst du das private Dashboard von deinem Rechner aus. Der Dienst läuft weiter, wenn du den Tunnel schließt.

> Die Software ist unter der MIT-Lizenz kostenlos. Testguthaben verfällt. Prüfe vorab den gesamten Verbrauch im Konto sowie die Kosten für Speicher, IP-Adressen und Datenverkehr. Eine Budgetwarnung allein begrenzt die Ausgaben nicht.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Für E2 empfehlen wir Google. Erstelle ein Projekt mit aktivierter Abrechnung und aktiviere Compute Engine und IAP. Wähle eine VM in us-central1, us-east1 oder us-west1. Verzichte auf externe IPv4, NAT und Load Balancer. Erlaube auf dieser VM TCP-Port 22 nur aus 35.235.240.0/20 und erteile Rechte für IAP-Tunnel und SSH. Nach der Testphase ist ein aktives Rechnungskonto erforderlich. Monatlich teilen sich alle Projekte die Laufzeit einer VM, 30 GB-Monate Standardspeicher und 1 GB ausgehenden Traffic aus Nordamerika zu berechtigten Zielen außer China und Australien.

[Freimengen · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Für Arm registriere dich bei Oracle und wähle deine Heimatregion. Nutze ein berechtigtes Ubuntu-Image und hinterlege deinen öffentlichen SSH-Schlüssel. Prüfe die Kosten der öffentlichen IP und beschränke direkten SSH-Zugriff auf Port 22 auf deine IP. Die monatlichen A1-Freimengen reichen kontoweit für bis zu 2 OCPUs und 12 GB RAM. Start- und Blockvolumes teilen sich 200 GB.

Oracles E2 Micro steht unter Umständen nur in einer Verfügbarkeitsdomain zur Verfügung. Bei Engpässen für A1 lass die Fehlerdomain automatisch wählen, versuche eine kleinere VM oder eine andere zulässige Verfügbarkeitsdomain in der Heimatregion oder warte. PAYG kann Limits und Support ändern, garantiert aber keine Kapazität und kann Kosten verursachen.

[Freimengen · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Paket auf dem Rechner vorbereiten

Entpacke die ZIP-Datei und öffne ein Terminal im Ordner mit `Cargo.toml`. Führe nur die Befehle deines Anbieters einzeln aus. Unter Windows kannst du `py` verwenden. Notiere die SHA-256-Prüfsumme. Das Paket enthält OceanoHub Lite (Rust).

[ZIP herunterladen · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Ersetze `PROJECT_ID`, `VM` und `ZONE` durch Projekt-ID, Instanznamen und Zone. Bei Oracle steht `KEY` für den Pfad zum privaten SSH-Schlüssel und `HOST` für die Server-IP.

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

## 2. Auf der VM installieren

Prüfe Architektur und Datei in der SSH-Sitzung.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Bei abweichender SHA-256-Prüfsumme brich ab. Stimmen die Werte überein, installiere in einem neuen Ordner und achte auf **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Privates Dashboard öffnen

Lass den passenden Tunnel in einem zweiten Terminal auf deinem Rechner laufen. Halte 3420 und 8080 aus dem Internet gesperrt. Die folgenden Links führen über SSH zur VM.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Website öffnen](http://127.0.0.1:8080)

## 4. Veröffentlichen und zurücksetzen

Lies den Schreibschlüssel im privaten SSH-Terminal mit `sudo cat /var/lib/oceanohub/admin.key` aus. Benenne die Version im Dashboard, wähle einen öffentlichen Ordner mit `index.html` auf oberster Ebene und bestätige mit dem Schlüssel. Lade keine Zugangsdaten hoch. Pro Version gelten 1.000 Dateien und 8 MiB. Aktiviere `inicio`, um das Beispiel wiederherzustellen.

| Português (Brasil) | Deutsch |
| --- | --- |
| Nova publicação | Neue Version |
| Abrir site | Website öffnen |
| Ativar | Aktivieren |
| Domínio e HTTPS | Domain und HTTPS |
| Planejador de VM | VM-Planer |
| Idioma | Sprache |
| Automático | Automatisch |

<a id="https"></a>

## 5. Website über HTTPS bereitstellen

Besucher benötigen einen öffentlichen Zugang. Prüfe die Netzkosten, richte DNS auf die öffentliche Adresse, öffne für die Website nur TCP 80 und 443 und installiere Caddy. Ersetze `site.example.org` im Caddyfile durch deine Domain. Das Dashboard bleibt hinter SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Sichere vor Updates `/var/lib/oceanohub` privat. Prüfe zum Schluss Datenträger, reservierte IP-Adressen und Abrechnung. Für Ressourcen einer gestoppten VM können weiterhin Gebühren anfallen.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
