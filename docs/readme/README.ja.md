# OceanoHub Community · 日本語

> **OceanoHub はわずか 208 MiB のメモリで動作しました**
>
> スワップを無効にした Debian 12 の仮想マシンで、バージョン 0.6.0 は 360 件の HTTP リクエストを処理しました。さらに、1 MiB のページを公開して前のバージョンに戻す操作を 6 回完了しました。 [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[インストールガイド](../cloud/ja.md) · [デモ](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM プランナー](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · サイト · ブログ · ショップ](../WORDPRESS.md)** · 別のドメインまたはサブドメインを使用してください。ショップには WooCommerce がインストールされ、決済は無効のままです。 [📷](../GALERIA.md#wordpress)

## ホスティング管理パネルの比較

| パネル | ライセンス | サーバーのメモリ | 主な用途 |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | 無料 · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | 静的サイト 1 件と旧版への復元 |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | 有料 | 2 GB (Ubuntu) | メールとデータベースを含む 1 アカウント |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | 有料 | 1 GB + 1 GB swap (Linux) | 最大 10 ドメイン |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | 無料版または Pro 版 | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | 無料 | 1 GB (SpamAssassin + ClamAV なし) | DNS、メール、バックアップ |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | 無料 | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | セルフホストは無料 | 2 GB (推奨) | Git によるデプロイとコンテナ管理 |

208 MiB はテストに合格した仮想マシンの中で最も少ないメモリ容量です。本番環境ではさらに必要になる場合があります。他のパネルの値は各提供元の要件または推奨値です。 [テスト方法と出典](../COMPARE.md)

OceanoHub Community は [OceanoHub](https://oceanohub.com/) の無料でオープンソースの Lite 版です。完全版のソースコードは非公開です。Rust で開発したこのエディションへの[改善の提案](../../CONTRIBUTING.md)を歓迎します。
