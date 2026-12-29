# OceanoHub Community · Bahasa Melayu

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Perancang VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Tangkapan skrin](../GALERIA.md) · [MIT](../../LICENSE) · [Perancang luar talian](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · Muat turun Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Pasang](../WORDPRESS.md) · [Fail · SFTP](../FILES.md)

Laman web / Blog · 1 GiB · Kedai · 2 GiB. Sediakan VM sekali melalui SSH. Memori ialah anggaran. Semak kos sebelum menambah sumber.

OceanoHub Community ialah edisi Lite [OceanoHub](https://oceanohub.com/) yang percuma dan bersumber terbuka. Kod sumber versi penuh kekal peribadi. Anda boleh menambah baik edisi Rust ini dan [mencadangkan perubahan](../../CONTRIBUTING.md).

## Hos laman web statik pada VM awan kecil

Pilih satu penyedia. Seorang pentadbir mengurus satu laman dan menyimpan sehingga 24 versi pada VM. Buka panel peribadi daripada komputer melalui terowong SSH. Perkhidmatan terus berjalan apabila terowong ditutup.

> Perisian ini percuma di bawah lesen MIT. Kredit percubaan akan luput. Semak penggunaan seluruh akaun serta caj cakera, IP dan trafik. Amaran belanjawan sahaja tidak menghentikan perbelanjaan.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Untuk E2, kami mengesyorkan Google. Daftar, cipta projek dengan pengebilan aktif dan dayakan Compute Engine serta IAP. Pilih satu VM di us-central1, us-east1 atau us-west1 tanpa IPv4 luaran, NAT atau pengimbang beban. Benarkan TCP 22 ke VM ini hanya daripada 35.235.240.0/20. Beri pentadbir kebenaran untuk terowong IAP dan SSH. Akaun pengebilan aktif diperlukan selepas percubaan. Kuota bulanan bersama meliputi jam operasi satu VM, cakera standard 30 GB-bulan dan 1 GB trafik keluar dari Amerika Utara ke destinasi layak selain China dan Australia.

[Kuota percuma · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Untuk Arm, daftar di Oracle dan pilih rantau utama. Pilih imej Ubuntu yang layak dan tambah kunci SSH awam. Semak caj IP awam dan hadkan SSH langsung melalui TCP 22 kepada IP anda. Kuota A1 bulanan seluruh akaun bersamaan maksimum 2 OCPU dan RAM 12 GB. Volum but dan blok berkongsi 200 GB.

E2 Micro Oracle mungkin terhad kepada satu domain ketersediaan. Jika kapasiti A1 tidak mencukupi, biarkan domain kerosakan dipilih secara automatik. Cuba VM lebih kecil, domain lain yang layak di rantau utama atau tunggu. PAYG boleh mengubah had dan sokongan tetapi tidak menjamin kapasiti dan boleh dikenakan caj.

[Kuota percuma · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Sediakan pakej pada komputer

Ekstrak ZIP dan buka terminal dalam folder yang mengandungi `Cargo.toml`. Jalankan arahan penyedia anda satu demi satu. Pada Windows gunakan `py` jika perlu. Simpan nilai SHA-256 yang dipaparkan. Pakej mengandungi OceanoHub Lite (Rust).

[Muat turun ZIP · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

Gantikan `PROJECT_ID`, `VM` dan `ZONE` dengan ID projek, nama tika dan zon. Untuk Oracle, gunakan laluan kunci SSH peribadi bagi `KEY` dan IP pelayan bagi `HOST`.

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

## 2. Pasang pada VM

Semak seni bina dan fail yang diterima dalam sesi SSH.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

Berhenti jika SHA-256 berbeza daripada nilai pada komputer. Jika sepadan, pasang dalam direktori baharu dan semak paparan **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Buka panel peribadi

Biarkan terowong yang sesuai aktif dalam terminal kedua komputer. Jangan dedahkan port 3420 dan 8080 kepada internet. Pautan berikut mencapai VM melalui SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Buka laman](http://127.0.0.1:8080)

## 4. Terbit dan pulihkan versi

Dapatkan kunci tulis dengan `sudo cat /var/lib/oceanohub/admin.key` dalam terminal SSH peribadi. Namakan versi dalam panel, pilih folder awam dengan `index.html` di aras teratas dan sahkan dengan kunci. Jangan muat naik maklumat log masuk. Had setiap versi ialah 1,000 fail dan 8 MiB. Aktifkan `inicio` untuk kembali kepada contoh.

| Português (Brasil) | Bahasa Melayu |
| --- | --- |
| Nova publicação | Keluaran baharu |
| Abrir site | Buka laman |
| Ativar | Aktifkan |
| Domínio e HTTPS | Domain dan HTTPS |
| Planejador de VM | Perancang VM |
| Idioma | Bahasa |
| Automático | Automatik |

<a id="https"></a>

## 5. Sediakan HTTPS untuk pelawat

Semak kos laluan awam. Halakan DNS ke alamat awam, buka hanya TCP 80 dan 443 untuk laman, pasang Caddy dan gantikan `site.example.org` dengan domain anda dalam Caddyfile. Kekalkan akses panel melalui SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Sebelum mengemas kini, simpan salinan peribadi `/var/lib/oceanohub`. Selepas selesai, semak cakera, IP yang ditempah dan bil. Menghentikan VM boleh meninggalkan sumber yang masih dicaj.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
