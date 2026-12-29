# OceanoHub Community · 简体中文

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [虚拟机规划器](https://oceanohub.com/apps/oceanohub-community/planejador/) · [界面截图](../GALERIA.md) · [MIT](../../LICENSE) · [离线规划工具](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · 下载 Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [安装](../WORDPRESS.md) · [文件数 · SFTP](../FILES.md)

网站 / 博客 · 1 GiB · 网店 · 2 GiB. 通过 SSH 一次性配置虚拟机。内存数值为估算值。增加资源前请先确认费用。

OceanoHub Community 是 [OceanoHub](https://oceanohub.com/) 的免费开源精简版（Lite）。完整版的源代码仍然保密。欢迎改进这个 Rust 版本并[提交更改](../../CONTRIBUTING.md)。

## 在云端小型虚拟机上托管静态网站

选择一家云服务商即可。每台虚拟机由一人管理一个网站，最多保留 24 个版本。通过 SSH 隧道访问私有控制面板。关闭隧道后，网站服务仍在云端运行。

> 软件采用 MIT 许可，可免费使用。试用金有期限。创建资源前，请核对整个账户的免费额度、磁盘、IP 和流量费用。仅设置预算提醒无法阻止扣费。

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

如需 E2，建议选择 Google。注册后创建已关联结算账户的项目，启用 Compute Engine 和 IAP。在 us-central1、us-east1 或 us-west1 选择一台虚拟机，不分配外部 IPv4，不启用 NAT 或负载均衡。只允许 35.235.240.0/20 通过 TCP 22 访问该虚拟机，为管理员授予 IAP 隧道和 SSH 权限。试用期结束后须保持结算账户有效。共享月度额度为一台虚拟机的运行时数、30 GB·月标准磁盘和 1 GB 从北美发往符合条件目的地的出站流量（不含中国和澳大利亚）。

[免费额度 · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

如需 Arm，注册 Oracle 账户并选择主区域。使用符合免费条件的 Ubuntu 镜像并添加 SSH 公钥。直连前核对公网 IP 费用，只允许自己的 IP 访问 TCP 22。账户共享的 A1 月度额度相当于最多 2 个 OCPU 和 12 GB 内存。启动卷和块存储卷合计共享 200 GB。

Oracle 的 E2 Micro 可能仅限一个可用域。若 A1 容量不足，请让系统自动选择故障域，尝试较小规格或主区域内其他符合条件的可用域，或稍后再试。按量付费（PAYG）可能改变配额和支持级别，但不保证有资源，也可能产生费用。

[免费额度 · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. 在自己的电脑上准备安装包

解压 ZIP，在包含 `Cargo.toml` 的目录打开终端。逐行运行所选服务商对应的命令。Windows 可用 `py`。保存输出的 SHA-256。安装包内含 OceanoHub Lite (Rust)。

[下载 ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

将 `PROJECT_ID`、`VM`、`ZONE` 替换为项目 ID、实例名称和可用区。Oracle 用户将 `KEY` 替换为 SSH 私钥路径，将 `HOST` 替换为服务器 IP。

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

## 2. 在虚拟机上安装

在 SSH 会话中核对架构与文件。

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

若 SHA-256 与电脑上的值不同，请停止。若一致，请在新目录中安装，并确认输出 **OK**。

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. 访问私有控制面板

在电脑上另开一个终端，保持对应隧道运行。不要向互联网开放 3420 和 8080 端口。以下链接通过 SSH 连接云端虚拟机。

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [打开网站](http://127.0.0.1:8080)

## 4. 发布与回滚

在私密的 SSH 终端执行 `sudo cat /var/lib/oceanohub/admin.key` 获取管理密钥。在面板中命名版本，选择根目录下含有 `index.html` 的公开文件夹，用密钥确认。不要上传任何密钥。每个版本最多 1,000 个文件、8 MiB。激活 `inicio` 可恢复示例。

| Português (Brasil) | 简体中文 |
| --- | --- |
| Nova publicação | 发布新版本 |
| Abrir site | 打开网站 |
| Ativar | 启用 |
| Domínio e HTTPS | 域名和 HTTPS |
| Planejador de VM | 虚拟机规划器 |
| Idioma | 语言 |
| Automático | 自动 |

<a id="https"></a>

## 5. 通过 HTTPS 对外提供网站

先核对公网接入费用。将 DNS 指向公网地址，只为网站开放 TCP 80 和 443，安装 Caddy，在 Caddyfile 中将 `site.example.org` 换成自己的域名。控制面板仍只通过 SSH 访问。

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

更新前请私下备份 `/var/lib/oceanohub`。停用时请检查磁盘、保留 IP 和账单。仅关闭虚拟机仍可能产生费用。

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
