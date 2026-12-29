# OceanoHub Community · Tiếng Việt

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Lập kế hoạch VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Ảnh màn hình](../GALERIA.md) · [MIT](../../LICENSE) · [Công cụ lập kế hoạch ngoại tuyến](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Tải xuống Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Cài đặt](../WORDPRESS.md) · [Tệp · SFTP](../FILES.md)

Trang web / Blog · 1 GiB · Cửa hàng · 2 GiB. Chuẩn bị máy ảo một lần qua SSH. Bộ nhớ hiển thị là ước tính. Kiểm tra chi phí trước khi thêm tài nguyên.

OceanoHub Community là phiên bản Lite miễn phí và mã nguồn mở của [OceanoHub](https://oceanohub.com/). Mã nguồn của phiên bản đầy đủ vẫn được giữ riêng. Bạn có thể cải tiến phiên bản viết bằng Rust này và [đề xuất thay đổi](../../CONTRIBUTING.md).

## Lưu trữ trang web tĩnh trên máy ảo đám mây nhỏ

Chọn một nhà cung cấp. Một người quản lý một trang web và giữ tối đa 24 phiên bản trên máy ảo. Mở bảng điều khiển riêng từ máy tính qua đường hầm SSH. Dịch vụ vẫn chạy khi bạn đóng đường hầm.

> Phần mềm miễn phí theo giấy phép MIT. Tín dụng dùng thử có hạn. Hãy kiểm tra mức sử dụng của cả tài khoản và phí ổ đĩa, IP, lưu lượng. Chỉ đặt cảnh báo ngân sách sẽ không ngăn phát sinh phí.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Với E2, nên dùng Google. Đăng ký, tạo dự án có thanh toán và bật Compute Engine cùng IAP. Chọn một máy ảo ở us-central1, us-east1 hoặc us-west1, không dùng IPv4 bên ngoài, NAT hay bộ cân bằng tải. Chỉ cho phép TCP 22 từ 35.235.240.0/20 đến máy này. Cấp quyền đường hầm IAP và SSH cho quản trị viên. Hết thời gian dùng thử cần có tài khoản thanh toán đang hoạt động. Hạn mức chung hằng tháng gồm số giờ của một máy ảo, 30 GB-tháng ổ đĩa tiêu chuẩn và 1 GB truyền từ Bắc Mỹ đến các đích đủ điều kiện, trừ Trung Quốc và Úc.

[Hạn mức miễn phí · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Với Arm, đăng ký Oracle và chọn khu vực chính. Dùng ảnh Ubuntu đủ điều kiện và thêm khóa SSH công khai. Nếu kết nối SSH trực tiếp, kiểm tra phí IP công cộng và chỉ mở TCP 22 cho IP của bạn. Cả tài khoản dùng chung hạn mức A1 tương đương tối đa 2 OCPU và 12 GB RAM trong tháng. Ổ khởi động và ổ lưu trữ khối dùng chung 200 GB.

E2 Micro của Oracle có thể chỉ có ở một miền sẵn sàng. Khi A1 thiếu tài nguyên, để hệ thống tự chọn miền lỗi, thử cấu hình nhỏ hơn, miền sẵn sàng khác đủ điều kiện trong khu vực chính hoặc chờ. PAYG có thể thay đổi hạn mức và hỗ trợ nhưng không bảo đảm có chỗ và có thể phát sinh phí.

[Hạn mức miễn phí · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Chuẩn bị trên máy tính

Giải nén ZIP và mở cửa sổ dòng lệnh ở thư mục chứa `Cargo.toml`. Chỉ chạy lần lượt các lệnh của nhà cung cấp đã chọn. Trên Windows có thể dùng `py`. Lưu mã SHA-256 hiển thị. Gói đã kèm OceanoHub Lite (Rust).

[Tải ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Thay `PROJECT_ID`, `VM` và `ZONE` bằng mã dự án, tên máy và vùng. Với Oracle, thay `KEY` bằng đường dẫn khóa SSH riêng và `HOST` bằng IP máy chủ.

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

## 2. Cài trên máy ảo

Kiểm tra kiến trúc và tệp đã chuyển trong phiên SSH.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Dừng nếu SHA-256 khác với mã trên máy tính. Nếu trùng, cài vào thư mục mới và kiểm tra thông báo **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Mở bảng điều khiển riêng

Giữ đường hầm tương ứng chạy ở cửa sổ dòng lệnh thứ hai trên máy tính. Không mở cổng 3420 và 8080 ra internet. Các liên kết dưới đây kết nối tới máy ảo qua SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Mở trang web](http://127.0.0.1:8080)

## 4. Xuất bản và khôi phục

Trong phiên SSH riêng tư, lấy khóa ghi bằng `sudo cat /var/lib/oceanohub/admin.key`. Đặt tên phiên bản trong bảng điều khiển, chọn thư mục công khai có `index.html` ở thư mục gốc rồi xác nhận bằng khóa. Không tải thông tin đăng nhập lên. Mỗi phiên bản tối đa 1.000 tệp và 8 MiB. Kích hoạt `inicio` để trở lại ví dụ.

| Português (Brasil) | Tiếng Việt |
| --- | --- |
| Nova publicação | Phát hành mới |
| Abrir site | Mở trang web |
| Ativar | Kích hoạt |
| Domínio e HTTPS | Tên miền và HTTPS |
| Planejador de VM | Lập kế hoạch VM |
| Idioma | Ngôn ngữ |
| Automático | Tự động |

<a id="https"></a>

## 5. Phục vụ khách qua HTTPS

Kiểm tra chi phí kết nối công cộng. Trỏ DNS đến địa chỉ công cộng, chỉ mở TCP 80 và 443 cho trang web, cài Caddy rồi thay `site.example.org` bằng tên miền của bạn trong Caddyfile. Giữ bảng điều khiển sau đường hầm SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Trước khi cập nhật, lưu bản sao riêng của `/var/lib/oceanohub`. Khi dùng xong, kiểm tra ổ đĩa, IP đặt trước và hóa đơn. Dừng máy ảo vẫn có thể để lại tài nguyên tính phí.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
