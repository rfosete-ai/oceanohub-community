# OceanoHub Community · Ελληνικά

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Σχεδιασμός VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Στιγμιότυπα](../GALERIA.md) · [MIT](../../LICENSE) · [Εργαλείο σχεδιασμού εκτός σύνδεσης](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Λήψη Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Εγκατάσταση](../WORDPRESS.md) · [Αρχεία · SFTP](../FILES.md)

Ιστότοπος / Ιστολόγιο · 1 GiB · Κατάστημα · 2 GiB. Προετοιμάστε τη VM μία φορά μέσω SSH. Η μνήμη είναι εκτίμηση. Ελέγξτε το κόστος πριν προσθέσετε πόρους.

Το OceanoHub Community είναι η δωρεάν έκδοση Lite του [OceanoHub](https://oceanohub.com/) με ανοικτό κώδικα. Ο κώδικας της πλήρους έκδοσης παραμένει ιδιωτικός. Μπορείτε να βελτιώσετε αυτή την έκδοση σε Rust και να [προτείνετε αλλαγές](../../CONTRIBUTING.md).

## Φιλοξενία στατικού ιστοτόπου σε μικρή εικονική μηχανή

Επιλέξτε έναν πάροχο. Ένας διαχειριστής χειρίζεται έναν ιστότοπο με έως 24 εκδόσεις ανά μηχανή. Από τον υπολογιστή σας ανοίγετε τον ιδιωτικό πίνακα μέσω σήραγγας SSH. Η υπηρεσία συνεχίζει να λειτουργεί όταν κλείσει η σήραγγα.

> Το λογισμικό διατίθεται δωρεάν με άδεια MIT. Οι δοκιμαστικές πιστώσεις λήγουν. Ελέγξτε τη χρήση όλου του λογαριασμού και τις χρεώσεις για δίσκους, IP και κίνηση. Μια ειδοποίηση προϋπολογισμού από μόνη της δεν σταματά τις χρεώσεις.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Για E2 προτείνουμε την Google. Εγγραφείτε, δημιουργήστε έργο με χρέωση και ενεργοποιήστε Compute Engine και IAP. Επιλέξτε μία μηχανή σε us-central1, us-east1 ή us-west1 χωρίς εξωτερική IPv4, NAT ή εξισορρόπηση φορτίου. Επιτρέψτε TCP 22 προς αυτή τη μηχανή μόνο από 35.235.240.0/20 και δώστε δικαιώματα σήραγγας IAP και SSH. Μετά τη δοκιμή απαιτείται ενεργός λογαριασμός χρέωσης. Το κοινό μηνιαίο όριο καλύπτει τις ώρες μιας μηχανής, 30 GB-μήνες τυπικού δίσκου και 1 GB εξερχόμενων δεδομένων από Βόρεια Αμερική προς επιλέξιμους προορισμούς εκτός Κίνας και Αυστραλίας.

[Δωρεάν όρια · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Για Arm εγγραφείτε στην Oracle, επιλέξτε κύρια περιοχή και επιλέξιμη εικόνα Ubuntu και προσθέστε το δημόσιο κλειδί SSH. Ελέγξτε το κόστος δημόσιας IP και περιορίστε την άμεση σύνδεση TCP 22 στη δική σας IP. Το κοινό μηνιαίο όριο A1 αντιστοιχεί σε έως 2 OCPU και 12 GB RAM. Οι τόμοι εκκίνησης και αποθήκευσης σε μπλοκ μοιράζονται 200 GB.

Η E2 Micro της Oracle μπορεί να περιορίζεται σε έναν τομέα διαθεσιμότητας. Αν δεν υπάρχει χωρητικότητα A1, αφήστε αυτόματη την επιλογή Fault Domain, δοκιμάστε μικρότερη μηχανή ή άλλον επιλέξιμο τομέα στην κύρια περιοχή ή περιμένετε. Το PAYG μπορεί να αλλάξει όρια και υποστήριξη, αλλά δεν εγγυάται χωρητικότητα και επιτρέπει χρεώσεις.

[Δωρεάν όρια · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Προετοιμασία στον υπολογιστή

Αποσυμπιέστε το ZIP και ανοίξτε τερματικό στον φάκελο με το `Cargo.toml`. Εκτελέστε μία μία μόνο τις εντολές του παρόχου σας. Στα Windows μπορείτε να χρησιμοποιήσετε `py`. Κρατήστε την τιμή SHA-256. Το πακέτο περιέχει OceanoHub Lite (Rust).

[Λήψη ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Αντικαταστήστε τα `PROJECT_ID`, `VM` και `ZONE` με το αναγνωριστικό έργου, το όνομα μηχανής και τη ζώνη. Στην Oracle βάλτε τη διαδρομή του ιδιωτικού κλειδιού SSH στο `KEY` και την IP του διακομιστή στο `HOST`.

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

## 2. Εγκατάσταση στη μηχανή

Ελέγξτε την αρχιτεκτονική και το αρχείο μέσω SSH.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Αν το SHA-256 διαφέρει από την τιμή στον υπολογιστή σας, σταματήστε. Αν ταιριάζει, εγκαταστήστε σε νέο φάκελο και ελέγξτε ότι εμφανίζεται **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Άνοιγμα ιδιωτικού πίνακα

Κρατήστε ανοιχτή τη σήραγγα σε δεύτερο τερματικό του υπολογιστή σας. Μην ανοίξετε τις θύρες 3420 και 8080 στο διαδίκτυο. Οι παρακάτω σύνδεσμοι οδηγούν στη μηχανή μέσω SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Άνοιγμα ιστοτόπου](http://127.0.0.1:8080)

## 4. Δημοσίευση και επαναφορά

Διαβάστε το κλειδί σε ιδιωτικό τερματικό SSH με `sudo cat /var/lib/oceanohub/admin.key`. Ονομάστε την έκδοση, επιλέξτε δημόσιο φάκελο με `index.html` στη ρίζα και επιβεβαιώστε με το κλειδί. Μην ανεβάζετε διαπιστευτήρια. Όριο ανά έκδοση 1.000 αρχεία και 8 MiB. Ενεργοποιήστε το `inicio` για το παράδειγμα.

| Português (Brasil) | Ελληνικά |
| --- | --- |
| Nova publicação | Νέα δημοσίευση |
| Abrir site | Άνοιγμα ιστοτόπου |
| Ativar | Ενεργοποίηση |
| Domínio e HTTPS | Τομέας και HTTPS |
| Planejador de VM | Σχεδιασμός VM |
| Idioma | Γλώσσα |
| Automático | Αυτόματα |

<a id="https"></a>

## 5. Πρόσβαση μέσω HTTPS

Ελέγξτε το κόστος δημόσιας πρόσβασης. Κατευθύνετε το DNS στη δημόσια διεύθυνση, ανοίξτε μόνο TCP 80 και 443 για τον ιστότοπο και εγκαταστήστε Caddy. Αντικαταστήστε το `site.example.org` στο Caddyfile με τον τομέα σας. Διατηρήστε τον πίνακα πίσω από SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Πριν από ενημέρωση κρατήστε ιδιωτικό αντίγραφο του `/var/lib/oceanohub`. Στο τέλος ελέγξτε δίσκους, δεσμευμένες IP και χρεώσεις. Η διακοπή της μηχανής μπορεί να αφήσει πόρους με χρέωση.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
