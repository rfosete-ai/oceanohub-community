# OceanoHub Community · 日本語

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM プランナー](https://oceanohub.com/apps/oceanohub-community/planejador/) · [画面例](../GALERIA.md) · [MIT](../../LICENSE) · [オフライン計算ツール](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · ダウンロード Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [インストール](../WORDPRESS.md) · [ファイル数 · SFTP](../FILES.md)

サイト / ブログ · 1 GiB · ショップ · 2 GiB. 最初に一度だけ SSH で VM を準備します。メモリは目安です。リソースを追加する前に料金を確認してください。

OceanoHub Community は [OceanoHub](https://oceanohub.com/) の無料でオープンソースの Lite 版です。完全版のソースコードは非公開です。Rust で開発したこのエディションへの[改善の提案](../../CONTRIBUTING.md)を歓迎します。

## 小さなクラウド VM で静的サイトを公開する

クラウド事業者はどちらか一方を選びます。1 台の VM で 1 人が 1 サイトを管理し、最大 24 世代を保存できます。手元のパソコンから SSH トンネルで非公開の管理画面に接続します。トンネルを閉じても VM 上のサービスは動作し続けます。

> ソフトウェアは MIT ライセンスで無料です。試用クレジットには有効期限があります。作成前にアカウント全体の使用量とディスク、IP、通信の料金を確認しましょう。予算通知だけでは課金は止まりません。

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2 には Google をおすすめします。登録後、請求先を設定したプロジェクトを作成し、Compute Engine と IAP を有効にします。us-central1、us-east1、us-west1 のいずれかに VM を 1 台作り、外部 IPv4、NAT、ロードバランサは使いません。対象 VM の TCP 22 は 35.235.240.0/20 からのみ許可し、管理者に IAP トンネルと SSH の権限を付与します。試用後は有効な請求先アカウントが必要です。月間の共有無料枠は VM 1 台分の時間、標準ディスク 30 GB 月、北米から対象地域への送信 1 GB です。中国とオーストラリアは送信先の対象外です。

[無料枠 · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm には Oracle を選びます。登録時にホーム・リージョンを選び、無料枠対象の Ubuntu イメージと SSH 公開鍵を設定します。直接 SSH 接続する場合はパブリック IP の料金を確認し、TCP 22 は自分の IP に限定します。アカウント全体で A1 は月あたり最大 2 OCPU とメモリー 12 GB 相当、ブート・ボリュームとブロック・ボリュームは合計 200 GB です。

Oracle の E2 Micro は利用可能な可用性ドメインが 1 つに限られる場合があります。A1 の容量不足時はフォルト・ドメインを自動選択にし、小さい構成や同じホーム・リージョンの別の対象ドメインを試すか、時間をおきます。従量課金（PAYG）で上限やサポートが変わる場合もありますが、空き容量は保証されず、費用が発生し得ます。

[無料枠 · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. 手元のパソコンで準備する

ZIP を展開し、`Cargo.toml` があるフォルダーで端末を開きます。選んだ事業者のコマンドだけを 1 行ずつ実行します。Windows では必要に応じて `py` を使います。表示された SHA-256 を控えてください。パッケージには OceanoHub Lite (Rust) が含まれます。

[ZIP をダウンロード · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

`PROJECT_ID`、`VM`、`ZONE` をプロジェクト ID、インスタンス名、ゾーンに置き換えます。Oracle では `KEY` に SSH 秘密鍵のパス、`HOST` にサーバーの IP を指定します。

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

## 2. VM にインストールする

SSH セッションで CPU アーキテクチャと転送したファイルを確認します。

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

SHA-256 が手元の値と違う場合は中止します。一致したら新しいディレクトリにインストールし、**OK** を確認します。

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. 非公開の管理画面を開く

手元の別の端末で該当するトンネルを開いたままにします。3420 と 8080 はインターネットに公開しません。以下のリンクは SSH 経由で VM に接続します。

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [サイトを開く](http://127.0.0.1:8080)

## 4. 公開と復元

他人に見られない SSH 端末で `sudo cat /var/lib/oceanohub/admin.key` を実行し、書き込み用の鍵を確認します。管理画面で版に名前を付け、直下に `index.html` がある公開用フォルダーを選び、鍵で確定します。認証情報は送信しないでください。各版の上限は 1,000 ファイル、8 MiB です。`inicio` を有効にするとサンプルに戻ります。

| Português (Brasil) | 日本語 |
| --- | --- |
| Nova publicação | 新しい版を公開 |
| Abrir site | サイトを開く |
| Ativar | 有効化 |
| Domínio e HTTPS | ドメインと HTTPS |
| Planejador de VM | VM プランナー |
| Idioma | 言語 |
| Automático | 自動 |

<a id="https"></a>

## 5. HTTPS で公開する

訪問者用の公開経路が必要です。まず通信費を確認し、DNS を公開アドレスに向け、サイト用に TCP 80 と 443 のみを開けます。Caddy をインストールし、Caddyfile の `site.example.org` を自分のドメインに置き換えます。管理画面への接続には引き続き SSH を使います。

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

更新前に `/var/lib/oceanohub` を非公開の場所に保存します。利用終了時はディスク、予約 IP、請求を確認してください。VM を停止した後も有料のリソースが残ることがあります。

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
