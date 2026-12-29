# OceanoHub Community · Polski

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Planer maszyn VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Zrzuty ekranu](../GALERIA.md) · [MIT](../../LICENSE) · [Kalkulator offline](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Pobierz Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Zainstaluj](../WORDPRESS.md) · [Pliki · SFTP](../FILES.md)

Strona / Blog · 1 GiB · Sklep · 2 GiB. Przygotuj maszynę raz przez SSH. Pamięć jest szacunkowa. Sprawdź koszty przed dodaniem zasobów.

OceanoHub Community to bezpłatna edycja Lite projektu [OceanoHub](https://oceanohub.com/) z otwartym kodem źródłowym. Kod pełnej wersji pozostaje prywatny. Możesz ulepszać tę edycję napisaną w Rust i [zgłaszać zmiany](../../CONTRIBUTING.md).

## Uruchom statyczną stronę na małej maszynie w chmurze

Wybierz jednego dostawcę. Jeden administrator obsługuje jedną stronę na maszynie wirtualnej i może zachować do 24 wersji. Prywatny panel otworzysz na swoim komputerze przez tunel SSH. Po zamknięciu tunelu usługa działa dalej.

> Oprogramowanie jest bezpłatne na licencji MIT. Środki próbne wygasają. Sprawdź zużycie na całym koncie i ceny dysków, adresów IP i transferu. Sam alert budżetowy nie zatrzymuje wydatków.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Dla E2 polecamy Google. Załóż konto, utwórz projekt z rozliczeniami i włącz Compute Engine oraz IAP. Wybierz jedną maszynę w us-central1, us-east1 lub us-west1 bez zewnętrznego IPv4, NAT i równoważenia obciążenia. Na tej maszynie zezwól na TCP 22 tylko z 35.235.240.0/20 i nadaj uprawnienia do tunelu IAP i SSH. Po okresie próbnym wymagane jest aktywne konto rozliczeniowe. Wspólny limit miesięczny obejmuje godziny jednej maszyny, 30 GB-miesięcy dysku standardowego i 1 GB transferu z Ameryki Północnej do dozwolonych miejsc poza Chinami i Australią.

[Bezpłatne limity · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Dla Arm zarejestruj się w Oracle, wybierz region macierzysty i bezpłatny obraz Ubuntu oraz dodaj publiczny klucz SSH. Przy bezpośrednim SSH sprawdź cenę publicznego IP i ogranicz TCP 22 do swojego IP. Wspólny limit A1 to maksymalnie 2 OCPU i 12 GB RAM przez miesiąc. Woluminy rozruchowe i blokowe dzielą 200 GB.

E2 Micro w Oracle może być dostępna tylko w jednej domenie dostępności. Gdy brakuje mocy A1, zostaw automatyczny wybór domeny błędów, spróbuj mniejszej maszyny, innej dozwolonej domeny dostępności w tym regionie lub poczekaj. PAYG może zmienić limity i wsparcie, ale nie gwarantuje dostępności i może powodować opłaty.

[Bezpłatne limity · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Przygotuj pakiet na komputerze

Rozpakuj ZIP, otwórz terminal w folderze z `Cargo.toml` i pojedynczo wykonaj polecenia swojego dostawcy. W Windows możesz użyć `py`. Zachowaj wyświetloną sumę SHA-256. Pakiet zawiera OceanoHub Lite (Rust).

[Pobierz ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Zastąp `PROJECT_ID`, `VM` i `ZONE` identyfikatorem projektu, nazwą instancji i strefą. W Oracle podaj ścieżkę do prywatnego klucza SSH zamiast `KEY` i IP serwera zamiast `HOST`.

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

## 2. Zainstaluj na maszynie

W sesji SSH sprawdź architekturę i przesłany plik.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Jeśli SHA-256 różni się od wartości na komputerze, przerwij. Jeśli jest zgodna, zainstaluj w nowym folderze i sprawdź, czy pojawi się **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Otwórz prywatny panel

W drugim terminalu komputera utrzymuj odpowiedni tunel. Nie otwieraj portów 3420 i 8080 na internet. Poniższe linki prowadzą do maszyny przez SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Otwórz stronę](http://127.0.0.1:8080)

## 4. Publikuj i przywracaj

W prywatnym terminalu SSH odczytaj klucz poleceniem `sudo cat /var/lib/oceanohub/admin.key`. Nadaj nazwę wersji, wybierz publiczny folder z `index.html` w katalogu głównym i potwierdź kluczem. Nie przesyłaj danych logowania. Limit wersji to 1 000 plików i 8 MiB. Aktywuj `inicio`, by wrócić do przykładu.

| Português (Brasil) | Polski |
| --- | --- |
| Nova publicação | Nowa publikacja |
| Abrir site | Otwórz stronę |
| Ativar | Aktywuj |
| Domínio e HTTPS | Domena i HTTPS |
| Planejador de VM | Planer maszyn VM |
| Idioma | Język |
| Automático | Automatycznie |

<a id="https"></a>

## 5. Udostępnij stronę przez HTTPS

Sprawdź koszt publicznego dostępu. Skieruj DNS na publiczny adres, otwórz dla strony tylko TCP 80 i 443 i zainstaluj Caddy. W Caddyfile zastąp `site.example.org` swoją domeną. Dostęp do panelu zachowaj przez SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Przed aktualizacją zachowaj prywatną kopię `/var/lib/oceanohub`. Po zakończeniu sprawdź dyski, zarezerwowane IP i rozliczenia. Zatrzymanie maszyny może pozostawić płatne zasoby.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
