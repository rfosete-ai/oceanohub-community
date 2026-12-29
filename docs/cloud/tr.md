# OceanoHub Community · Türkçe

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Sanal makine planlayıcı](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Ekran görüntüleri](../GALERIA.md) · [MIT](../../LICENSE) · [Çevrimdışı planlayıcı](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · İndir Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Yükle](../WORDPRESS.md) · [Dosyalar · SFTP](../FILES.md)

Web sitesi / Blog · 1 GiB · Mağaza · 2 GiB. Sanal makineyi SSH üzerinden bir kez hazırlayın. Bellek değeri tahminidir. Kaynak eklemeden önce maliyeti kontrol edin.

OceanoHub Community, [OceanoHub](https://oceanohub.com/) projesinin ücretsiz ve açık kaynaklı Lite sürümüdür. Tam sürümün kaynak kodu gizlidir. Rust ile yazılan bu sürümü geliştirebilir ve [değişiklik önerebilirsiniz](../../CONTRIBUTING.md).

## Küçük bir bulut sunucusunda statik site barındırın

Tek bir sağlayıcı seçin. Bir yönetici, sanal makinede tek siteyi yönetip 24 sürüm saklayabilir. Bilgisayarınızdan SSH tüneliyle özel panele erişirsiniz. Tünel kapanınca hizmet çalışmaya devam eder.

> MIT lisanslı yazılım ücretsizdir. Deneme kredilerinin süresi dolar. Tüm hesabın kullanımını ve disk, IP, trafik ücretlerini kontrol edin. Bütçe uyarısı tek başına harcamayı durdurmaz.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2 için Google önerilir. Kaydolun, faturalandırmayı etkinleştirdiğiniz bir proje oluşturun ve Compute Engine ile IAP’yi açın. us-central1, us-east1 veya us-west1 içinde tek VM seçin. Harici IPv4, NAT ve yük dengeleyici kullanmayın. Bu makinede TCP 22’ye yalnızca 35.235.240.0/20 üzerinden izin verin. Yöneticiye IAP tüneli ve SSH yetkisi tanıyın. Deneme sonrası etkin faturalandırma hesabı gerekir. Ortak aylık kota bir VM’nin saatlerini, 30 GB-ay standart diski ve Kuzey Amerika’dan Çin ve Avustralya hariç uygun hedeflere 1 GB çıkışı kapsar.

[Ücretsiz kotalar · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm için Oracle’a kaydolup ana bölgenizi seçin. Ücretsiz kapsama giren bir Ubuntu görüntüsü kullanın ve açık SSH anahtarınızı ekleyin. Doğrudan SSH için genel IP ücretini kontrol edin ve TCP 22’yi kendi IP’nizle sınırlayın. A1 için hesap genelinde ay boyunca en fazla 2 OCPU ve 12 GB RAM kullanılabilir. Önyükleme ve blok birimleri 200 GB’ı paylaşır.

Oracle E2 Micro tek bir kullanılabilirlik alanıyla sınırlı olabilir. A1 kapasitesi yoksa hata alanını otomatik bırakın. Daha küçük bir VM veya ana bölgedeki başka bir uygun alanı deneyin ya da bekleyin. PAYG limit ve desteği değiştirebilir, ancak kapasiteyi garanti etmez ve ücrete yol açabilir.

[Ücretsiz kotalar · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Bilgisayarınızda hazırlayın

ZIP’i açıp `Cargo.toml` dosyasının olduğu klasörde terminal çalıştırın. Yalnızca sağlayıcınıza ait komutları tek tek yürütün. Windows’ta `py` kullanabilirsiniz. Yazdırılan SHA-256 değerini saklayın. Paket OceanoHub Lite (Rust) içerir.

[ZIP indir · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

`PROJECT_ID`, `VM` ve `ZONE` yerine proje kimliği, örnek adı ve bölge alt alanını girin. Oracle’da `KEY` için özel SSH anahtarının yolunu, `HOST` için sunucu IP’sini kullanın.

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

## 2. Sanal makineye kurun

SSH oturumunda mimariyi ve dosyayı doğrulayın.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

SHA-256 bilgisayardaki değerden farklıysa durun. Aynıysa yeni bir dizine kurun ve **OK** çıktısını arayın.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Özel paneli açın

Bilgisayarınızda ikinci bir terminalde ilgili tüneli açık tutun. 3420 ve 8080 bağlantı noktalarını internete açmayın. Aşağıdaki bağlantılar SSH üzerinden VM’ye ulaşır.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Siteyi aç](http://127.0.0.1:8080)

## 4. Yayımlayın ve geri alın

Özel SSH terminalinde `sudo cat /var/lib/oceanohub/admin.key` ile yazma anahtarını alın. Panelde sürüme ad verin, kökünde `index.html` olan herkese açık içerik klasörünü seçin ve anahtarla onaylayın. Gizli bilgi yüklemeyin. Sürüm başına 1.000 dosya ve 8 MiB sınırı vardır. Örneğe dönmek için `inicio` sürümünü etkinleştirin.

| Português (Brasil) | Türkçe |
| --- | --- |
| Nova publicação | Yeni sürüm yayımla |
| Abrir site | Siteyi aç |
| Ativar | Etkinleştir |
| Domínio e HTTPS | Alan adı ve HTTPS |
| Planejador de VM | Sanal makine planlayıcı |
| Idioma | Dil |
| Automático | Otomatik |

<a id="https"></a>

## 5. HTTPS ile erişim sağlayın

Ziyaretçiler için genel erişimin maliyetini kontrol edin. DNS’i genel adrese yönlendirin. Site için yalnızca TCP 80 ve 443’ü açın, Caddy kurun ve Caddyfile içinde `site.example.org` yerine alan adınızı yazın. Paneli SSH arkasında tutun.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Güncellemeden önce `/var/lib/oceanohub` dizininin özel bir kopyasını saklayın. İşiniz bitince diskleri, ayrılmış IP’leri ve faturayı inceleyin. VM’yi durdursanız bile bazı kaynaklar ücretli kalabilir.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
