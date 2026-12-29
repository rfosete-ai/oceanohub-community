# OceanoHub Community · Bahasa Indonesia

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Perencana VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Tangkapan layar](../GALERIA.md) · [MIT](../../LICENSE) · [Perencana luring](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · Unduh Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Pasang](../WORDPRESS.md) · [Berkas · SFTP](../FILES.md)

Situs web / Blog · 1 GiB · Toko · 2 GiB. Siapkan VM sekali melalui SSH. Memori adalah perkiraan. Periksa biaya sebelum menambah sumber daya.

OceanoHub Community adalah edisi Lite gratis dan bersumber terbuka dari [OceanoHub](https://oceanohub.com/). Kode sumber versi lengkap tetap privat. Anda dapat menyempurnakan edisi Rust ini dan [mengajukan perubahan](../../CONTRIBUTING.md).

## Menjalankan situs statis di VM cloud kecil

Pilih satu penyedia. Satu pengelola dapat mengurus satu situs dan menyimpan hingga 24 versi di VM. Panel privat dibuka dari komputer melalui terowongan SSH. Layanan tetap berjalan saat terowongan ditutup.

> Perangkat lunak berlisensi MIT ini gratis. Kredit uji coba memiliki masa berlaku. Periksa penggunaan seluruh akun serta biaya disk, IP, dan lalu lintas. Peringatan anggaran saja tidak menghentikan pengeluaran.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Untuk E2, pilih Google. Daftar, buat proyek dengan penagihan aktif, lalu aktifkan Compute Engine dan IAP. Gunakan satu VM di us-central1, us-east1, atau us-west1 tanpa IPv4 eksternal, NAT, atau penyeimbang beban. Izinkan TCP 22 ke VM ini hanya dari 35.235.240.0/20. Beri pengelola izin terowongan IAP dan SSH. Akun penagihan aktif diperlukan setelah uji coba. Kuota bulanan bersama mencakup jam operasi satu VM, disk standar 30 GB-bulan, dan 1 GB data keluar dari Amerika Utara ke tujuan yang memenuhi syarat, kecuali Tiongkok dan Australia.

[Kuota gratis · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Untuk Arm, daftar di Oracle dan pilih wilayah utama. Pilih citra Ubuntu yang memenuhi syarat dan tambahkan kunci SSH publik. Untuk SSH langsung, periksa biaya IP publik dan batasi TCP 22 ke IP Anda. Kuota bulanan A1 di seluruh akun setara dengan maksimal 2 OCPU dan RAM 12 GB. Volume boot dan blok berbagi 200 GB.

E2 Micro Oracle bisa terbatas pada satu domain ketersediaan. Jika kapasitas A1 habis, biarkan domain kegagalan dipilih otomatis, coba VM lebih kecil atau domain lain yang memenuhi syarat di wilayah utama, atau tunggu. PAYG dapat mengubah batas dan dukungan, tetapi tidak menjamin kapasitas dan dapat menimbulkan biaya.

[Kuota gratis · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Siapkan paket di komputer

Ekstrak ZIP dan buka terminal di folder `Cargo.toml`. Jalankan perintah penyedia Anda satu per satu. Di Windows gunakan `py` jika perlu. Simpan SHA-256 yang ditampilkan. Paket sudah mencakup OceanoHub Lite (Rust).

[Unduh ZIP · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

Ganti `PROJECT_ID`, `VM`, dan `ZONE` dengan ID proyek, nama instance, dan zona. Untuk Oracle, ganti `KEY` dengan lokasi kunci SSH privat dan `HOST` dengan IP server.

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

## 2. Pasang di VM

Periksa arsitektur dan berkas yang dikirim dalam sesi SSH.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

Berhenti jika SHA-256 berbeda dari nilai di komputer. Jika cocok, pasang di direktori baru dan pastikan **OK** muncul.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Buka panel privat

Biarkan terowongan yang sesuai aktif di terminal kedua komputer. Jangan buka port 3420 dan 8080 ke internet. Tautan berikut menuju VM melalui SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Buka situs](http://127.0.0.1:8080)

## 4. Terbitkan dan pulihkan

Baca kunci tulis dengan `sudo cat /var/lib/oceanohub/admin.key` di terminal SSH privat. Beri nama versi di panel, pilih folder publik dengan `index.html` di tingkat teratas, lalu konfirmasi dengan kunci. Jangan unggah kredensial. Batas setiap versi adalah 1.000 berkas dan 8 MiB. Aktifkan `inicio` untuk kembali ke contoh.

| Português (Brasil) | Bahasa Indonesia |
| --- | --- |
| Nova publicação | Rilis baru |
| Abrir site | Buka situs |
| Ativar | Aktifkan |
| Domínio e HTTPS | Domain dan HTTPS |
| Planejador de VM | Perencana VM |
| Idioma | Bahasa |
| Automático | Otomatis |

<a id="https"></a>

## 5. Sediakan akses HTTPS

Pengunjung perlu jalur publik. Periksa biaya jaringan, arahkan DNS ke alamat publik, buka hanya TCP 80 dan 443 untuk situs, lalu pasang Caddy. Ganti `site.example.org` dengan domain Anda di Caddyfile. Pertahankan akses panel melalui SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Sebelum memperbarui, simpan salinan privat `/var/lib/oceanohub`. Setelah selesai, periksa disk, IP yang dicadangkan, dan tagihan. Sumber daya berbayar bisa tetap ada setelah VM dihentikan.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
