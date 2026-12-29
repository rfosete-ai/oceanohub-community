<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · 简体中文

**[WordPress · 0.7.1 · 网站 · 博客 · 网店](../WORDPRESS.md)** · 请使用单独的域名或子域名。网店将安装 WooCommerce，不会启用支付。 [📷](../GALERIA.md#wordpress)

**[下载 · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [文件数 · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**免费试用** · 直接在浏览器中临时试用，无需域名或服务器。请使用示例数据，并在关闭或刷新前导出。

**使用我的服务器** · 网站 / 博客 · 1 GiB · 网店 · 2 GiB. 通过 SSH 一次性配置虚拟机。内存数值为估算值。增加资源前请先确认费用。

### 静态网站 · 0.6.0

> **OceanoHub 仅用 208 MiB 内存就能运行**
>
> 在未启用交换空间的 Debian 12 虚拟机上，0.6.0 版处理了 360 次 HTTP 请求，并完成了六轮测试。每轮都发布一个 1 MiB 的页面，然后恢复到上一版本。 [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[安装指南](../cloud/zh-Hans.md) · [演示](https://oceanohub.com/apps/oceanohub-community/demo/) · [虚拟机规划器](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## 主机管理面板对比

| 面板 | 授权方式 | 服务器内存 | 典型用途 |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | 免费 · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | 单个静态网站，支持版本回退 |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | 付费 | 2 GB (Ubuntu) | 一个账户，含电子邮件和数据库 |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | 付费 | 1 GB + 1 GB swap (Linux) | 最多 10 个域名 |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | 免费版或专业版 | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | 免费 | 1 GB (不启用 SpamAssassin + ClamAV) | DNS、邮件和备份 |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | 免费 | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | 自托管免费 | 2 GB (建议配置) | 通过 Git 部署和管理容器 |

208 MiB 是通过测试的虚拟机中最低的内存配置。生产环境可能需要更多内存。其他面板的数据来自各厂商公布的要求或建议。 [测试方法与来源](../COMPARE.md)

OceanoHub Community 是 [OceanoHub](https://oceanohub.com/) 的免费开源精简版（Lite）。完整版的源代码仍然保密。欢迎改进这个 Rust 版本并[提交更改](../../CONTRIBUTING.md)。
