<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · ไทย

**[WordPress · 0.7.1 · เว็บไซต์ · บล็อก · ร้านค้า](../WORDPRESS.md)** · ใช้โดเมนหรือโดเมนย่อยแยกต่างหาก ร้านค้าจะติดตั้ง WooCommerce โดยไม่เปิดใช้การชำระเงิน [📷](../GALERIA.md#wordpress)

**[ดาวน์โหลด · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [ไฟล์ · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**ใช้ฟรี** · ทดลองชั่วคราวในเบราว์เซอร์โดยไม่ต้องมีโดเมนหรือเซิร์ฟเวอร์ ใช้ข้อมูลตัวอย่างและส่งออกก่อนปิดหรือรีเฟรช

**ใช้เซิร์ฟเวอร์ของฉัน** · เว็บไซต์ / บล็อก · 1 GiB · ร้านค้า · 2 GiB. เตรียม VM ผ่าน SSH เพียงครั้งเดียว ค่าหน่วยความจำเป็นค่าประมาณ ตรวจสอบค่าใช้จ่ายก่อนเพิ่มทรัพยากร

### เว็บไซต์แบบคงที่ · 0.6.0

> **OceanoHub ทำงานได้ด้วย RAM เพียง 208 MiB**
>
> บนเครื่องเสมือน Debian 12 ที่ปิดสวอป รุ่น 0.6.0 ประมวลผลคำขอ HTTP ได้ 360 ครั้ง และทดสอบครบ 6 รอบ โดยแต่ละรอบเผยแพร่หน้าเว็บขนาด 1 MiB แล้วย้อนกลับไปยังรุ่นก่อนหน้า [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[คู่มือการติดตั้ง](../cloud/th.md) · [สาธิต](https://oceanohub.com/apps/oceanohub-community/demo/) · [เครื่องมือวางแผน VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## เปรียบเทียบแผงควบคุมโฮสติ้ง

| แผงควบคุม | สิทธิ์การใช้งาน | RAM ของเซิร์ฟเวอร์ | การใช้งานหลัก |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | ฟรี · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | เว็บไซต์แบบสแตติกหนึ่งแห่งและการย้อนรุ่น |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | มีค่าใช้จ่าย | 2 GB (Ubuntu) | หนึ่งบัญชีพร้อมอีเมลและฐานข้อมูล |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | มีค่าใช้จ่าย | 1 GB + 1 GB swap (Linux) | สูงสุด 10 โดเมน |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | ฟรีหรือ Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | ฟรี | 1 GB (ไม่ใช้ SpamAssassin + ClamAV) | DNS อีเมล และการสำรองข้อมูล |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | ฟรี | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | ฟรีเมื่อใช้เซิร์ฟเวอร์ของตนเอง | 2 GB (แนะนำ) | ปรับใช้ผ่าน Git และจัดการคอนเทนเนอร์ |

208 MiB คือขนาด RAM ต่ำสุดของเครื่องเสมือนที่ผ่านการทดสอบ การใช้งานจริงอาจต้องใช้มากกว่านี้ ตัวเลขอื่นเป็นข้อกำหนดหรือคำแนะนำจากผู้ให้บริการ [วิธีทดสอบและแหล่งข้อมูล](../COMPARE.md)

OceanoHub Community คือ [OceanoHub](https://oceanohub.com/) รุ่น Lite แบบโอเพนซอร์สที่ใช้งานได้ฟรี ซอร์สโค้ดของรุ่นเต็มยังคงเป็นส่วนตัว คุณสามารถปรับปรุงรุ่นนี้ที่เขียนด้วย Rust และ[เสนอการเปลี่ยนแปลง](../../CONTRIBUTING.md)ได้
