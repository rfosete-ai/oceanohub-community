# OceanoHub Community · ไทย

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [เครื่องมือวางแผน VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [ภาพหน้าจอ](../GALERIA.md) · [MIT](../../LICENSE) · [เครื่องมือวางแผนออฟไลน์](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html)

**[WordPress · WooCommerce · ดาวน์โหลด Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [ติดตั้ง](../WORDPRESS.md) · [ไฟล์ · SFTP](../FILES.md)

เว็บไซต์ / บล็อก · 1 GiB · ร้านค้า · 2 GiB. เตรียม VM ผ่าน SSH เพียงครั้งเดียว ค่าหน่วยความจำเป็นค่าประมาณ ตรวจสอบค่าใช้จ่ายก่อนเพิ่มทรัพยากร

OceanoHub Community คือ [OceanoHub](https://oceanohub.com/) รุ่น Lite แบบโอเพนซอร์สที่ใช้งานได้ฟรี ซอร์สโค้ดของรุ่นเต็มยังคงเป็นส่วนตัว คุณสามารถปรับปรุงรุ่นนี้ที่เขียนด้วย Rust และ[เสนอการเปลี่ยนแปลง](../../CONTRIBUTING.md)ได้

## โฮสต์เว็บไซต์แบบสแตติกบน VM ขนาดเล็กในคลาวด์

เลือกผู้ให้บริการรายเดียว ผู้ดูแลหนึ่งคนจัดการหนึ่งเว็บไซต์และเก็บได้สูงสุด 24 เวอร์ชันต่อ VM เปิดแผงควบคุมส่วนตัวผ่านอุโมงค์ SSH จากคอมพิวเตอร์ของคุณ เมื่อปิดอุโมงค์แล้วบริการบน VM ยังคงทำงาน

> ซอฟต์แวร์นี้ใช้ฟรีตามสัญญาอนุญาต MIT เครดิตทดลองมีวันหมดอายุ ตรวจสอบการใช้งานทั้งบัญชีและค่าดิสก์ IP และการรับส่งข้อมูล การแจ้งเตือนงบประมาณอย่างเดียวไม่หยุดค่าใช้จ่าย

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

สำหรับ E2 แนะนำ Google สมัครบัญชี สร้างโปรเจกต์ที่ผูกกับบัญชีเรียกเก็บเงิน แล้วเปิด Compute Engine และ IAP เลือก VM หนึ่งเครื่องใน us-central1, us-east1 หรือ us-west1 งด IPv4 ภายนอก, NAT และตัวจัดสรรภาระงาน อนุญาต TCP 22 เข้า VM นี้จาก 35.235.240.0/20 เท่านั้น ให้สิทธิ์อุโมงค์ IAP และ SSH แก่ผู้ดูแล หลังหมดช่วงทดลองต้องมีบัญชีเรียกเก็บเงินที่ใช้งานได้ โควตารวมรายเดือนครอบคลุมชั่วโมงของ VM หนึ่งเครื่อง ดิสก์มาตรฐาน 30 GB-เดือน และข้อมูลขาออก 1 GB จากอเมริกาเหนือไปยังปลายทางที่เข้าเกณฑ์ ยกเว้นจีนและออสเตรเลีย

[โควตาฟรี · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

สำหรับ Arm ให้สมัคร Oracle เลือกภูมิภาคหลัก อิมเมจ Ubuntu ที่เข้าเกณฑ์ และเพิ่มกุญแจสาธารณะ SSH หากเชื่อมต่อโดยตรงให้ตรวจค่าบริการ IP สาธารณะและจำกัด TCP 22 ไว้เฉพาะ IP ของคุณ โควตา A1 ที่ใช้ร่วมกันทั้งบัญชีเทียบเท่าสูงสุด 2 OCPU กับ RAM 12 GB ตลอดเดือน ดิสก์บูตและบล็อกวอลุ่มรวมกันได้ 200 GB

Oracle E2 Micro อาจจำกัดอยู่ใน Availability Domain เดียว หาก A1 เต็ม ให้ระบบเลือก Fault Domain อัตโนมัติ ลองลดขนาด VM เปลี่ยนไปใช้โดเมนอื่นที่เข้าเกณฑ์ในภูมิภาคหลัก หรือรอ PAYG อาจเปลี่ยนขีดจำกัดและการสนับสนุน แต่ไม่รับประกันทรัพยากรและอาจมีค่าใช้จ่าย

[โควตาฟรี · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. เตรียมไฟล์บนคอมพิวเตอร์

แตกไฟล์ ZIP แล้วเปิดเทอร์มินัลในโฟลเดอร์ที่มี `Cargo.toml` รันเฉพาะคำสั่งของผู้ให้บริการที่เลือกทีละบรรทัด Windows ใช้ `py` ได้ จดค่า SHA-256 ที่แสดง แพ็กเกจรวม OceanoHub Lite (Rust) แล้ว

[ดาวน์โหลด ZIP · v0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) · [Python 3.10+](https://www.python.org/downloads/)

แทน `PROJECT_ID`, `VM` และ `ZONE` ด้วยรหัสโปรเจกต์ ชื่ออินสแตนซ์ และโซน สำหรับ Oracle ใช้พาธกุญแจ SSH ส่วนตัวแทน `KEY` และ IP เซิร์ฟเวอร์แทน `HOST`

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

## 2. ติดตั้งบน VM

ตรวจสอบสถาปัตยกรรมและไฟล์ที่ส่งในเซสชัน SSH

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

หาก SHA-256 ต่างจากค่าบนคอมพิวเตอร์ให้หยุด หากตรงกัน ให้ติดตั้งในไดเรกทอรีใหม่และตรวจว่าขึ้น **OK**

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. เปิดแผงควบคุมส่วนตัว

เปิดอุโมงค์ที่ตรงกับผู้ให้บริการค้างไว้ในเทอร์มินัลที่สองบนคอมพิวเตอร์ อย่าเปิดพอร์ต 3420 และ 8080 สู่อินเทอร์เน็ต ลิงก์ด้านล่างเชื่อมต่อ VM ผ่าน SSH

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [เปิดเว็บไซต์](http://127.0.0.1:8080)

## 4. เผยแพร่และย้อนเวอร์ชัน

ใช้ `sudo cat /var/lib/oceanohub/admin.key` ในเทอร์มินัล SSH ส่วนตัวเพื่ออ่านกุญแจเขียน ตั้งชื่อเวอร์ชันในแผง เลือกโฟลเดอร์สาธารณะที่มี `index.html` ในระดับบนสุด แล้วยืนยันด้วยกุญแจ อย่าอัปโหลดข้อมูลลับ จำกัด 1,000 ไฟล์และ 8 MiB ต่อเวอร์ชัน เปิดใช้ `inicio` เพื่อกลับไปยังตัวอย่าง

| Português (Brasil) | ไทย |
| --- | --- |
| Nova publicação | เผยแพร่รุ่นใหม่ |
| Abrir site | เปิดเว็บไซต์ |
| Ativar | เปิดใช้งาน |
| Domínio e HTTPS | โดเมนและ HTTPS |
| Planejador de VM | เครื่องมือวางแผน VM |
| Idioma | ภาษา |
| Automático | อัตโนมัติ |

<a id="https"></a>

## 5. ให้บริการผ่าน HTTPS

ตรวจสอบค่าเส้นทางสาธารณะสำหรับผู้เยี่ยมชม ชี้ DNS ไปยังที่อยู่สาธารณะ เปิดเฉพาะ TCP 80 และ 443 สำหรับเว็บไซต์ ติดตั้ง Caddy และเปลี่ยน `site.example.org` ใน Caddyfile เป็นโดเมนของคุณ ใช้ SSH เพื่อเข้าถึงแผงควบคุมเท่านั้น

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

ก่อนอัปเดตให้สำรอง `/var/lib/oceanohub` ในที่ส่วนตัว เมื่อเลิกใช้ให้ตรวจดิสก์ IP ที่จองไว้ และใบเรียกเก็บเงิน แม้หยุด VM แล้วบางทรัพยากรอาจยังมีค่าใช้จ่าย

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
