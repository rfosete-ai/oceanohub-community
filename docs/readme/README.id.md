# OceanoHub Community · Bahasa Indonesia

> **OceanoHub berjalan hanya dengan RAM 208 MiB**
>
> Pada mesin virtual Debian 12 tanpa swap, versi 0.6.0 menangani 360 permintaan HTTP. Dalam masing-masing dari enam putaran, sistem menerbitkan halaman 1 MiB lalu memulihkan versi sebelumnya. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Panduan instalasi](../cloud/id.md) · [Demo](https://oceanohub.com/apps/oceanohub-community/demo/) · [Perencana VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · Situs web · Blog · Toko](../WORDPRESS.md)** · Gunakan domain atau subdomain terpisah. Toko memasang WooCommerce tanpa mengaktifkan pembayaran. [📷](../GALERIA.md#wordpress)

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
