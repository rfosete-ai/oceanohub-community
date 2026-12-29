# OceanoHub Community · 繁體中文

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [虛擬機器規劃工具](https://oceanohub.com/apps/oceanohub-community/planejador/) · [畫面截圖](../GALERIA.md) · [MIT](../../LICENSE) · [離線規劃工具](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · 下載 Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [安裝](../WORDPRESS.md) · [檔案數 · SFTP](../FILES.md)

網站 / 部落格 · 1 GiB · 網路商店 · 2 GiB. 透過 SSH 設定虛擬機器一次。記憶體需求為估計值。新增資源前請先確認費用。

OceanoHub Community 是 [OceanoHub](https://oceanohub.com/) 免費開放原始碼的輕量版（Lite）。完整版的原始碼仍未公開。歡迎改進這個 Rust 版本並[提交變更](../../CONTRIBUTING.md)。

## 在小型雲端虛擬機器上架設靜態網站

請選擇一家雲端供應商。每部虛擬機器可由一人管理一個網站，最多保留 24 個版本。透過 SSH 通道從電腦開啟私人管理介面。關閉通道後，網站服務仍會在雲端執行。

> 本軟體採用 MIT 授權，可免費使用。試用額度有期限。建立資源前，請確認整個帳戶的用量與磁碟、IP、流量費用。只設定預算通知無法阻止扣款。

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

需要 E2 時建議選擇 Google。註冊後建立已連結帳單帳戶的專案，啟用 Compute Engine 和 IAP。在 us-central1、us-east1 或 us-west1 建立一部虛擬機器，停用外部 IPv4、NAT 及負載平衡器。僅允許 35.235.240.0/20 透過 TCP 22 連入該機器，並授予管理者 IAP 通道和 SSH 權限。試用結束後須保有有效的帳單帳戶。每月共用額度涵蓋一部機器的運作時數、30 GB·月標準磁碟，以及從北美傳至符合資格目的地的 1 GB 輸出流量，中國及澳洲除外。

[免費額度 · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

如需 Arm，請註冊 Oracle 並選好主要區域。選用符合免費條件的 Ubuntu 映像檔並加入 SSH 公開金鑰。直接連線前請確認公用 IP 費用，僅允許自己的 IP 連入 TCP 22。整個帳戶每月共用的 A1 額度相當於最多 2 個 OCPU 和 12 GB 記憶體。開機磁碟區和區塊磁碟區共用 200 GB。

Oracle 的 E2 Micro 可能僅適用於一個可用性網域。A1 容量不足時，請讓系統自動選擇故障網域，改用較小規格、改選主要區域內其他符合條件的可用性網域，或稍後再試。隨用隨付（PAYG）可能改變配額和支援服務，但不保證有容量，也可能收費。

[免費額度 · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. 在電腦上準備安裝套件

解壓縮 ZIP，在含有 `Cargo.toml` 的資料夾中開啟終端機。逐行執行所選供應商的指令。Windows 可用 `py`。請記下顯示的 SHA-256。套件已包含 OceanoHub Lite (Rust)。

[下載 ZIP · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

將 `PROJECT_ID`、`VM`、`ZONE` 換成專案 ID、執行個體名稱和可用區。使用 Oracle 時，將 `KEY` 換成 SSH 私密金鑰的路徑，`HOST` 換成伺服器 IP。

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

## 2. 在虛擬機器上安裝

在 SSH 工作階段中檢查架構和檔案。

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

若 SHA-256 與電腦上的值不同，請停止。若相同，請在新目錄中安裝並確認顯示 **OK**。

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. 開啟私人管理介面

在電腦另開一個終端機，讓對應的通道持續運作。請勿向網際網路開放 3420 和 8080 連接埠。下方連結會透過 SSH 連到雲端的虛擬機器。

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [開啟網站](http://127.0.0.1:8080)

## 4. 發佈與還原

在私人 SSH 終端機執行 `sudo cat /var/lib/oceanohub/admin.key` 取得寫入金鑰。在管理介面為版本命名，選擇根目錄含有 `index.html` 的公開資料夾，再用金鑰確認。請勿上傳任何憑證。每個版本最多 1,000 個檔案、8 MiB。啟用 `inicio` 即可還原範例。

| Português (Brasil) | 繁體中文 |
| --- | --- |
| Nova publicação | 發布新版本 |
| Abrir site | 開啟網站 |
| Ativar | 啟用 |
| Domínio e HTTPS | 網域與 HTTPS |
| Planejador de VM | 虛擬機器規劃工具 |
| Idioma | 語言 |
| Automático | 自動 |

<a id="https"></a>

## 5. 透過 HTTPS 提供網站

訪客需要公開連線路徑。先確認網路費用，將 DNS 指向公用位址，網站只開放 TCP 80 和 443。安裝 Caddy，在 Caddyfile 將 `site.example.org` 換成您的網域。管理介面仍只透過 SSH 存取。

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

更新前先私下備份 `/var/lib/oceanohub`。停用後請檢查磁碟、保留的 IP 和帳單。只停止虛擬機器仍可能產生費用。

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
