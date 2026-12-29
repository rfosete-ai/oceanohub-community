<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · 繁體中文

**[WordPress · 0.7.1 · 網站 · 部落格 · 網路商店](../WORDPRESS.md)** · 請使用獨立的網域或子網域。商店會安裝 WooCommerce，且不會啟用付款功能。 [📷](../GALERIA.md#wordpress)

**[下載 · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [檔案數 · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**免費試用** · 直接在瀏覽器中暫時試用，無需網域或伺服器。請使用範例資料，並在關閉或重新整理前匯出。

**使用我的伺服器** · 網站 / 部落格 · 1 GiB · 網路商店 · 2 GiB. 透過 SSH 設定虛擬機器一次。記憶體需求為估計值。新增資源前請先確認費用。

### 靜態網站 · 0.6.0

> **OceanoHub 僅用 208 MiB 記憶體就能執行**
>
> 在未啟用交換空間的 Debian 12 虛擬機器上，0.6.0 版處理了 360 次 HTTP 請求，並完成六輪測試。每輪都發布一個 1 MiB 的網頁，再還原至上一個版本。 [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[安裝指南](../cloud/zh-Hant.md) · [示範](https://oceanohub.com/apps/oceanohub-community/demo/) · [虛擬機器規劃工具](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## 主機管理面板比較

| 面板 | 授權方式 | 伺服器記憶體 | 常見用途 |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | 免費 · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | 單一靜態網站，支援版本還原 |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | 付費 | 2 GB (Ubuntu) | 一個帳號，含電子郵件和資料庫 |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | 付費 | 1 GB + 1 GB swap (Linux) | 最多 10 個網域 |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | 免費版或專業版 | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | 免費 | 1 GB (不啟用 SpamAssassin + ClamAV) | DNS、郵件與備份 |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | 免費 | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | 自行架設免費 | 2 GB (建議配置) | 透過 Git 部署和管理容器 |

208 MiB 是通過測試的虛擬機器中最低的記憶體配置。正式環境可能需要更多記憶體。其他面板的數據來自各廠商公布的需求或建議。 [測試方法與資料來源](../COMPARE.md)

OceanoHub Community 是 [OceanoHub](https://oceanohub.com/) 免費開放原始碼的輕量版（Lite）。完整版的原始碼仍未公開。歡迎改進這個 Rust 版本並[提交變更](../../CONTRIBUTING.md)。
