# OceanoHub Community · Tiếng Việt

> **OceanoHub chạy được chỉ với 208 MiB RAM**
>
> Trên máy ảo Debian 12 không dùng vùng nhớ hoán đổi, phiên bản 0.6.0 xử lý 360 yêu cầu HTTP. Trong mỗi lượt của sáu lượt thử, hệ thống đăng một trang 1 MiB rồi khôi phục phiên bản trước. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Hướng dẫn cài đặt](../cloud/vi.md) · [Bản thử](https://oceanohub.com/apps/oceanohub-community/demo/) · [Lập kế hoạch VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · Trang web · Blog · Cửa hàng](../WORDPRESS.md)** · Dùng tên miền hoặc tên miền phụ riêng. Cửa hàng cài WooCommerce mà không bật thanh toán. [📷](../GALERIA.md#wordpress)

## So sánh các bảng điều khiển lưu trữ web

| Bảng điều khiển | Giấy phép | RAM máy chủ | Mục đích sử dụng |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Miễn phí · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Một trang web tĩnh có thể khôi phục phiên bản cũ |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Trả phí | 2 GB (Ubuntu) | Một tài khoản có email và cơ sở dữ liệu |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Trả phí | 1 GB + 1 GB swap (Linux) | Tối đa 10 tên miền |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Miễn phí hoặc Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Miễn phí | 1 GB (không dùng SpamAssassin + ClamAV) | DNS, email và sao lưu |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Miễn phí | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Miễn phí khi tự lưu trữ | 2 GB (khuyến nghị) | Triển khai qua Git và quản lý container |

208 MiB là dung lượng RAM thấp nhất trong số các máy ảo vượt qua thử nghiệm. Khi vận hành thực tế có thể cần thêm RAM. Các số liệu còn lại là yêu cầu hoặc khuyến nghị của nhà cung cấp. [Phương pháp thử và nguồn dữ liệu](../COMPARE.md)

OceanoHub Community là phiên bản Lite miễn phí và mã nguồn mở của [OceanoHub](https://oceanohub.com/). Mã nguồn của phiên bản đầy đủ vẫn được giữ riêng. Bạn có thể cải tiến phiên bản viết bằng Rust này và [đề xuất thay đổi](../../CONTRIBUTING.md).
