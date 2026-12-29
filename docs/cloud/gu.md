# OceanoHub Community · ગુજરાતી

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM આયોજન](https://oceanohub.com/apps/oceanohub-community/planejador/) · [સ્ક્રીનશૉટ](../GALERIA.md) · [MIT](../../LICENSE) · [ઑફલાઇન આયોજન સાધન](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · ડાઉનલોડ Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [ઇન્સ્ટૉલ કરો](../WORDPRESS.md) · [ફાઇલો · SFTP](../FILES.md)

વેબસાઇટ / બ્લોગ · 1 GiB · દુકાન · 2 GiB. SSH વડે એકવાર VM તૈયાર કરો. મેમરી અંદાજિત છે. સંસાધનો વધારતા પહેલાં ખર્ચ તપાસો.

OceanoHub Community એ [OceanoHub](https://oceanohub.com/) ની મફત અને ઓપન સોર્સ Lite આવૃત્તિ છે. સંપૂર્ણ આવૃત્તિનો કોડ ખાનગી રહે છે. તમે Rust માં લખેલી આ આવૃત્તિ સુધારીને [ફેરફારો સૂચવી શકો છો](../../CONTRIBUTING.md).

## નાના ક્લાઉડ VM પર સ્થિર વેબસાઇટ ચલાવો

એક સેવા પ્રદાતા પસંદ કરો. એક સંચાલક એક VM પર એક સાઇટ અને તેની 24 આવૃત્તિ રાખી શકે છે. કમ્પ્યુટર પરથી SSH ટનલ દ્વારા ખાનગી પેનલ ખોલો. ટનલ બંધ કર્યા પછી પણ સેવા ચાલુ રહે છે.

> MIT લાઇસન્સવાળું સોફ્ટવેર મફત છે. અજમાયશની ક્રેડિટની મુદત પૂરી થાય છે. આખા ખાતાનો વપરાશ અને ડિસ્ક, IP તથા ટ્રાફિકના ભાવ તપાસો. માત્ર બજેટની ચેતવણી ખર્ચ અટકાવતી નથી.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2 માટે Google પસંદ કરો. નોંધણી કરી બિલિંગ ધરાવતો પ્રોજેક્ટ બનાવો અને Compute Engine તથા IAP ચાલુ કરો. us-central1, us-east1 અથવા us-west1 માં એક VM લો. બાહ્ય IPv4, NAT કે લોડ બેલેન્સર ટાળો. આ VM પર ફક્ત 35.235.240.0/20 માંથી TCP 22 ખોલો. સંચાલકને IAP ટનલ અને SSHની પરવાનગી આપો. અજમાયશ પછી સક્રિય બિલિંગ ખાતું જરૂરી છે. સહિયારી માસિક મર્યાદામાં એક VMના કલાકો, 30 GB-મહિના સ્ટાન્ડર્ડ ડિસ્ક અને ઉત્તર અમેરિકાથી ચીન તથા ઑસ્ટ્રેલિયા સિવાય પાત્ર સ્થળોએ 1 GB ડેટા મોકલવાનું સામેલ છે.

[મફત મર્યાદાઓ · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm માટે Oracleમાં નોંધણી કરી મુખ્ય પ્રદેશ અને પાત્ર Ubuntu ઇમેજ પસંદ કરો. જાહેર SSH કી ઉમેરો. સીધા SSH માટે જાહેર IPનો ભાવ તપાસો અને TCP 22 તમારા IP પૂરતો રાખો. આખા ખાતા માટે A1ની માસિક મર્યાદા વધુમાં વધુ 2 OCPU અને 12 GB RAM જેટલી છે. બૂટ અને બ્લોક વોલ્યુમ માટે કુલ 200 GB છે.

Oracle E2 Micro એક જ ઉપલબ્ધતા ડોમેનમાં મળી શકે છે. A1 માટે જગ્યા ન હોય તો Fault Domain આપમેળે પસંદ થવા દો. નાનો VM અથવા મુખ્ય પ્રદેશનું બીજું પાત્ર ડોમેન અજમાવો કે રાહ જુઓ. PAYGથી મર્યાદા અને સહાય બદલાઈ શકે છે. જગ્યા મળવાની ખાતરી નથી અને ખર્ચ થઈ શકે છે.

[મફત મર્યાદાઓ · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. કમ્પ્યુટર પર પેકેજ તૈયાર કરો

ZIP ખોલીને `Cargo.toml` ધરાવતા ફોલ્ડરમાં ટર્મિનલ ખોલો. ફક્ત તમારા પ્રદાતાના આદેશો એક પછી એક ચલાવો. Windowsમાં `py` વાપરી શકાય છે. દેખાતું SHA-256 સાચવો. પેકેજમાં OceanoHub Lite (Rust) છે.

[ZIP ડાઉનલોડ · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

`PROJECT_ID`, `VM` અને `ZONE`ની જગ્યાએ પ્રોજેક્ટ ID, ઇન્સ્ટન્સનું નામ અને ઝોન નાખો. Oracleમાં `KEY`ને બદલે ખાનગી SSH કીનો પાથ અને `HOST`ને બદલે સર્વરનો IP આપો.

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

## 2. VM પર ઇન્સ્ટોલ કરો

SSH સત્રમાં આર્કિટેક્ચર અને મોકલેલી ફાઇલ તપાસો.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

કમ્પ્યુટરનું SHA-256 ન મળે તો અટકો. સરખું હોય તો નવા ફોલ્ડરમાં ઇન્સ્ટોલ કરી **OK** જુઓ.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. ખાનગી પેનલ ખોલો

કમ્પ્યુટરના બીજા ટર્મિનલમાં યોગ્ય ટનલ ખુલ્લી રાખો. 3420 અને 8080 પોર્ટ ઇન્ટરનેટ માટે ખોલશો નહીં. નીચેની લિંક્સ SSHથી VM સુધી પહોંચે છે.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [સાઇટ ખોલો](http://127.0.0.1:8080)

## 4. પ્રકાશિત કરો અને પાછી આવૃત્તિ લાવો

ખાનગી SSH ટર્મિનલમાં `sudo cat /var/lib/oceanohub/admin.key` વડે કી મેળવો. પેનલમાં આવૃત્તિને નામ આપી મૂળમાં `index.html` ધરાવતું જાહેર ફોલ્ડર પસંદ કરો અને કીથી પુષ્ટિ કરો. ગુપ્ત માહિતી મોકલશો નહીં. આવૃત્તિ દીઠ 1,000 ફાઇલ અને 8 MiBની મર્યાદા છે. નમૂના માટે `inicio` સક્રિય કરો.

| Português (Brasil) | ગુજરાતી |
| --- | --- |
| Nova publicação | નવી આવૃત્તિ |
| Abrir site | સાઇટ ખોલો |
| Ativar | સક્રિય કરો |
| Domínio e HTTPS | ડોમેન અને HTTPS |
| Planejador de VM | VM આયોજન |
| Idioma | ભાષા |
| Automático | આપમેળે |

<a id="https"></a>

## 5. HTTPS પર સાઇટ બતાવો

જાહેર માર્ગનો ખર્ચ તપાસો. DNSને જાહેર સરનામે વાળો, સાઇટ માટે ફક્ત TCP 80 અને 443 ખોલો અને Caddy ઇન્સ્ટોલ કરો. Caddyfileમાં `site.example.org`ને બદલે તમારું ડોમેન લખો. પેનલ SSH મારફતે જ ખોલો.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

અપડેટ પહેલાં `/var/lib/oceanohub`ની ખાનગી નકલ રાખો. અંતે ડિસ્ક, અનામત IP અને બિલ તપાસો. VM બંધ કર્યા પછી પણ કેટલોક ખર્ચ ચાલુ રહી શકે છે.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
