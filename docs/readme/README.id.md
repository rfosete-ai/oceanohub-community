<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Bahasa Indonesia

**[WordPress · 0.7.1 · Situs web · Blog · Toko](../WORDPRESS.md)** · Gunakan domain atau subdomain terpisah. Toko memasang WooCommerce tanpa mengaktifkan pembayaran. [📷](../GALERIA.md#wordpress)

**[Unduh · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Berkas · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Coba gratis** · Uji sementara di peramban tanpa domain atau server. Gunakan data contoh dan ekspor sebelum menutup atau memuat ulang.

**Gunakan server saya** · Situs web / Blog · 1 GiB · Toko · 2 GiB. Siapkan VM sekali melalui SSH. Memori adalah perkiraan. Periksa biaya sebelum menambah sumber daya.

### Situs statis · 0.6.0

> **OceanoHub berjalan hanya dengan RAM 208 MiB**
>
> Pada mesin virtual Debian 12 tanpa swap, versi 0.6.0 menangani 360 permintaan HTTP. Dalam masing-masing dari enam putaran, sistem menerbitkan halaman 1 MiB lalu memulihkan versi sebelumnya. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Panduan instalasi](../cloud/id.md) · [Demo](https://oceanohub.com/apps/oceanohub-community/demo/) · [Perencana VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Perbandingan panel hosting

| Panel | Lisensi | RAM server | Kegunaan |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Gratis · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Satu situs statis dengan pemulihan versi |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Berbayar | 2 GB (Ubuntu) | Satu akun dengan email dan basis data |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Berbayar | 1 GB + 1 GB swap (Linux) | Hingga 10 domain |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Gratis atau Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Gratis | 1 GB (tanpa SpamAssassin + ClamAV) | DNS, email, dan pencadangan |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Gratis | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Gratis di server sendiri | 2 GB (disarankan) | Penerapan melalui Git dan pengelolaan kontainer |

208 MiB adalah kapasitas RAM terkecil pada mesin virtual yang lulus uji. Penggunaan di lingkungan produksi mungkin memerlukan lebih banyak RAM. Angka lainnya berasal dari persyaratan atau rekomendasi penyedia. [Metode pengujian dan sumber](../COMPARE.md)

OceanoHub Community adalah edisi Lite gratis dan bersumber terbuka dari [OceanoHub](https://oceanohub.com/). Kode sumber versi lengkap tetap privat. Anda dapat menyempurnakan edisi Rust ini dan [mengajukan perubahan](../../CONTRIBUTING.md).
