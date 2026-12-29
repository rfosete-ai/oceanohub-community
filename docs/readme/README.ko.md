<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · 한국어

**[WordPress · 0.7.1 · 웹사이트 · 블로그 · 쇼핑몰](../WORDPRESS.md)** · 별도 도메인이나 하위 도메인을 사용하세요. 쇼핑몰에는 결제를 활성화하지 않고 WooCommerce를 설치합니다. [📷](../GALERIA.md#wordpress)

**[다운로드 · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [파일 수 · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**무료로 체험** · 도메인이나 서버 없이 브라우저에서 잠시 체험하세요. 예시 데이터를 사용하고 닫거나 새로고침하기 전에 내보내세요.

**내 서버 사용** · 웹사이트 / 블로그 · 1 GiB · 쇼핑몰 · 2 GiB. 처음 한 번 SSH로 VM을 준비하세요. 메모리는 예상치입니다. 리소스를 추가하기 전에 비용을 확인하세요.

### 정적 사이트 · 0.6.0

> **OceanoHub는 단 208 MiB의 메모리로 실행됐습니다**
>
> 스왑을 끈 Debian 12 가상 머신에서 0.6.0 버전은 HTTP 요청 360건을 처리했습니다. 1 MiB 페이지를 게시하고 이전 버전으로 복원하는 작업도 여섯 차례 완료했습니다. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[설치 안내서](../cloud/ko.md) · [데모](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM 플래너](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## 호스팅 관리 패널 비교

| 패널 | 라이선스 | 서버 메모리 | 주요 용도 |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | 무료 · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | 정적 사이트 한 개와 이전 버전 복원 |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | 유료 | 2 GB (Ubuntu) | 이메일 및 데이터베이스가 포함된 계정 한 개 |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | 유료 | 1 GB + 1 GB swap (Linux) | 도메인 최대 10개 |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | 무료 또는 Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | 무료 | 1 GB (SpamAssassin + ClamAV 사용 안 함) | DNS, 이메일 및 백업 |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | 무료 | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | 직접 호스팅 시 무료 | 2 GB (권장) | Git 배포 및 컨테이너 관리 |

208 MiB는 테스트에 통과한 가상 머신 중 가장 작은 메모리 용량입니다. 실제 운영에는 더 많은 메모리가 필요할 수 있습니다. 다른 패널의 수치는 각 공급자의 요구 사항 또는 권장 사양입니다. [테스트 방법 및 출처](../COMPARE.md)

OceanoHub Community는 [OceanoHub](https://oceanohub.com/)의 무료 오픈 소스 Lite 버전입니다. 전체 버전의 소스 코드는 비공개입니다. Rust로 만든 이 버전을 개선하고 [변경 사항을 제안](../../CONTRIBUTING.md)할 수 있습니다.
