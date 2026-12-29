# OceanoHub Community · Français

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Planificateur de VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Captures d’écran](../GALERIA.md) · [MIT](../../LICENSE) · [Simulateur hors ligne](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · Télécharger Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Installer](../WORDPRESS.md) · [Fichiers · SFTP](../FILES.md)

Site web / Blog · 1 GiB · Boutique · 2 GiB. Préparez la VM une fois par SSH. La mémoire indiquée est une estimation. Vérifiez les coûts avant d’ajouter des ressources.

OceanoHub Community est l’édition Lite gratuite et libre d’[OceanoHub](https://oceanohub.com/). La version complète reste privée. Vous pouvez améliorer cette édition en Rust et [proposer vos modifications](../../CONTRIBUTING.md).

## Héberger un site statique sur une petite machine virtuelle

Choisissez un fournisseur. La VM héberge un site pour un seul administrateur et conserve jusqu’à 24 versions. Un tunnel SSH donne accès au tableau de bord privé. Le service continue de fonctionner quand vous fermez le tunnel.

> Le logiciel est gratuit sous licence MIT. Les crédits de bienvenue expirent. Vérifiez les quotas du compte, les disques, les adresses IP et le trafic. Une alerte budgétaire seule ne bloque pas les dépenses.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Pour E2, commencez ici. Inscrivez-vous, créez un projet avec facturation et activez Compute Engine et IAP. Choisissez une VM dans us-central1, us-east1 ou us-west1, sans IPv4 externe, NAT ni répartiteur de charge. Autorisez TCP 22 depuis 35.235.240.0/20 uniquement vers cette VM et accordez les droits SSH et de tunnel IAP. Après l’essai, la facturation doit rester active. Le quota mensuel partagé couvre les heures d’une VM, 30 Go-mois de disque standard et 1 Go de trafic sortant depuis l’Amérique du Nord vers les destinations admissibles, hors Chine et Australie.

[Quotas gratuits · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Pour Arm, ouvrez un compte dans votre région principale. Choisissez une image Ubuntu éligible et ajoutez votre clé SSH publique. Pour une connexion directe, vérifiez le coût de l’IP publique et limitez TCP 22 à votre adresse. Les quotas A1 partagés couvrent jusqu’à 2 OCPU et 12 Go de RAM sur le mois. Les 200 Go incluent les volumes de démarrage et de stockage bloc.

Chez Oracle, E2 Micro peut être limité à un seul domaine de disponibilité. Si A1 manque de capacité, laissez le domaine de panne en mode automatique, essayez une taille inférieure ou un autre domaine éligible, ou patientez. Le paiement à l’usage (PAYG) peut modifier les limites et l’assistance, sans garantir de place, et entraîner des frais.

[Quotas gratuits · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Préparer le paquet sur votre ordinateur

Décompressez le ZIP et ouvrez le dossier contenant `Cargo.toml` dans un terminal. Exécutez les lignes de votre fournisseur une à une. Sous Windows, utilisez `py` au besoin. Conservez le SHA-256 affiché. OceanoHub Lite (Rust) est inclus.

[Télécharger le ZIP · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

Remplacez `PROJECT_ID`, `VM` et `ZONE` par l’identifiant du projet, le nom de l’instance et sa zone. Pour Oracle, remplacez `KEY` par le chemin de la clé privée et `HOST` par l’IP du serveur.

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

## 2. Installer sur la VM

Dans la session SSH, vérifiez l’architecture et le fichier reçu.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

Si le SHA-256 diffère de celui de votre ordinateur, arrêtez-vous. Sinon, lancez l’installation dans un dossier neuf et vérifiez que **OK** s’affiche.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Ouvrir le tableau de bord privé

Dans un deuxième terminal de votre ordinateur, maintenez le tunnel ouvert. Gardez les ports 3420 et 8080 fermés sur internet. Les liens ci-dessous passent par SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Ouvrir le site](http://127.0.0.1:8080)

## 4. Publier et restaurer

Dans un terminal SSH privé, lisez la clé avec `sudo cat /var/lib/oceanohub/admin.key`. Nommez la version, choisissez un dossier public avec `index.html` à la racine et confirmez avec la clé. Ne publiez aucun secret. Limite par version de 1 000 fichiers et 8 Mio. Activez `inicio` pour retrouver l’exemple.

| Português (Brasil) | Français |
| --- | --- |
| Nova publicação | Nouvelle publication |
| Abrir site | Ouvrir le site |
| Ativar | Activer |
| Domínio e HTTPS | Domaine et HTTPS |
| Planejador de VM | Planificateur de VM |
| Idioma | Langue |
| Automático | Automatique |

<a id="https"></a>

## 5. Accueillir les visiteurs en HTTPS

Vérifiez le coût d’un accès public. Pointez le DNS vers l’adresse publique, ouvrez uniquement les ports TCP 80 et 443 pour le site et installez Caddy. Remplacez `site.example.org` par votre domaine dans le Caddyfile. Réservez le tableau de bord au tunnel SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Avant une mise à jour, conservez une copie privée de `/var/lib/oceanohub`. En fin d’utilisation, vérifiez les disques, les IP réservées et la facturation. L’arrêt de la VM peut laisser des ressources payantes.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
