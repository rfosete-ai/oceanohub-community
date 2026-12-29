# OceanoHub Community · 한국어

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [VM 플래너](https://oceanohub.com/apps/oceanohub-community/planejador/) · [화면 예시](../GALERIA.md) · [MIT](../../LICENSE) · [오프라인 계산기](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · 다운로드 Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [설치](../WORDPRESS.md) · [파일 수 · SFTP](../FILES.md)

웹사이트 / 블로그 · 1 GiB · 쇼핑몰 · 2 GiB. 처음 한 번 SSH로 VM을 준비하세요. 메모리는 예상치입니다. 리소스를 추가하기 전에 비용을 확인하세요.

OceanoHub Community는 [OceanoHub](https://oceanohub.com/)의 무료 오픈 소스 Lite 버전입니다. 전체 버전의 소스 코드는 비공개입니다. Rust로 만든 이 버전을 개선하고 [변경 사항을 제안](../../CONTRIBUTING.md)할 수 있습니다.

## 소형 클라우드 VM에서 정적 사이트 운영하기

두 제공업체 중 하나를 고르세요. 운영자 한 명이 VM 한 대에서 사이트 하나를 관리하고 최대 24개 버전을 보관합니다. 내 컴퓨터에서 SSH 터널로 비공개 관리 화면을 엽니다. 터널을 닫아도 VM에서는 서비스가 계속 실행됩니다.

> MIT 라이선스 소프트웨어는 무료입니다. 체험 크레딧은 만료됩니다. 리소스를 만들기 전에 계정 전체의 사용량과 디스크, IP, 트래픽 요금을 확인하세요. 예산 알림만으로는 결제를 막을 수 없습니다.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

E2는 Google을 권장합니다. 가입 후 결제 계정을 연결한 프로젝트를 만들고 Compute Engine과 IAP를 활성화하세요. us-central1, us-east1, us-west1 중 한 곳에 VM 한 대를 만들고 외부 IPv4, NAT, 부하 분산기는 사용하지 않습니다. 해당 VM의 TCP 22는 35.235.240.0/20에서만 허용하고 운영자에게 IAP 터널 및 SSH 권한을 부여하세요. 체험 후에는 활성 결제 계정이 필요합니다. 월간 공유 한도는 VM 한 대의 실행 시간, 표준 디스크 30 GB-월, 북미에서 중국과 호주를 제외한 대상 지역으로 나가는 데이터 1 GB입니다.

[무료 한도 · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Arm은 Oracle에 가입해 홈 리전을 선택하세요. 무료 대상 Ubuntu 이미지와 SSH 공개 키를 등록합니다. 직접 SSH로 접속할 때는 공인 IP 비용을 확인하고 TCP 22를 본인 IP로 제한합니다. 계정 전체의 A1 월간 한도는 최대 2 OCPU와 12 GB RAM에 해당합니다. 부트 볼륨과 블록 볼륨은 총 200 GB를 공유합니다.

Oracle E2 Micro는 가용성 도메인 하나에서만 제공될 수 있습니다. A1 용량이 부족하면 장애 도메인을 자동 선택으로 두고, 더 작은 사양이나 홈 리전의 다른 대상 가용성 도메인을 선택하거나 나중에 다시 시도하세요. 종량제(PAYG)는 한도나 지원이 달라져도 용량을 보장하지 않으며 요금이 발생할 수 있습니다.

[무료 한도 · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. 컴퓨터에서 패키지 준비하기

ZIP을 풀고 `Cargo.toml`가 있는 폴더에서 터미널을 여세요. 선택한 업체의 명령만 한 줄씩 실행합니다. Windows에서는 필요하면 `py`를 사용합니다. 출력된 SHA-256 값을 보관하세요. 패키지에 OceanoHub Lite(Rust)가 포함됩니다.

[ZIP 받기 · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

`PROJECT_ID`, `VM`, `ZONE`을 프로젝트 ID, 인스턴스 이름, 영역으로 바꿉니다. Oracle에서는 `KEY`에 SSH 비공개 키 경로를, `HOST`에 서버 IP를 입력합니다.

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

## 2. VM에 설치하기

SSH 세션에서 아키텍처와 전송한 파일을 확인합니다.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

컴퓨터에서 본 SHA-256 값과 다르면 중단하세요. 일치하면 새 디렉터리에 설치하고 **OK** 표시를 확인하세요.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. 비공개 관리 화면 열기

컴퓨터에서 두 번째 터미널을 열고 해당 터널을 유지하세요. 3420과 8080 포트는 인터넷에 공개하지 마세요. 아래 링크는 SSH를 통해 VM에 연결됩니다.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [사이트 열기](http://127.0.0.1:8080)

## 4. 게시하고 복원하기

비공개 SSH 터미널에서 `sudo cat /var/lib/oceanohub/admin.key`로 쓰기 키를 확인합니다. 관리 화면에서 버전 이름을 입력하고 최상위에 `index.html`이 있는 공개용 폴더를 선택한 뒤 키로 확인하세요. 인증 정보는 올리지 마세요. 버전당 최대 1,000개 파일과 8 MiB까지 가능합니다. `inicio`를 활성화하면 예제로 돌아갑니다.

| Português (Brasil) | 한국어 |
| --- | --- |
| Nova publicação | 새 버전 배포 |
| Abrir site | 사이트 열기 |
| Ativar | 활성화 |
| Domínio e HTTPS | 도메인 및 HTTPS |
| Planejador de VM | VM 플래너 |
| Idioma | 언어 |
| Automático | 자동 |

<a id="https"></a>

## 5. HTTPS로 사이트 공개하기

방문자가 접속하려면 공개 경로가 필요합니다. 네트워크 요금을 확인한 뒤 DNS를 공인 주소로 지정하고 사이트용으로 TCP 80과 443만 여세요. Caddy를 설치하고 Caddyfile의 `site.example.org`를 자신의 도메인으로 바꿉니다. 관리 화면은 계속 SSH로만 접속합니다.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

업데이트 전에 `/var/lib/oceanohub`를 비공개 장소에 복사하세요. 사용을 마치면 디스크, 예약 IP와 청구 내역을 확인합니다. VM을 중지해도 일부 리소스에는 비용이 발생할 수 있습니다.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
