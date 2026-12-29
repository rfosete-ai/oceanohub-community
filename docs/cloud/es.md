# OceanoHub Community · Español

[🌐 Languages](README.md) · [OceanoHub](https://oceanohub.com/) · [Planificador de VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Capturas](../GALERIA.md) · [MIT](../../LICENSE) · [Simulador sin conexión](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-planner.html)

**[WordPress · WooCommerce · Descargar Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html)** · [Instalar](../WORDPRESS.md) · [Archivos · SFTP](../FILES.md)

Sitio web / Blog · 1 GiB · Tienda · 2 GiB. Prepara la VM una vez por SSH. La memoria indicada es estimada. Comprueba los costes antes de ampliar los recursos.

OceanoHub Community es la edición Lite gratuita y de código abierto de [OceanoHub](https://oceanohub.com/). La versión completa sigue siendo privada. Puedes mejorar esta edición en Rust y [enviar tus cambios](../../CONTRIBUTING.md).

## Aloja un sitio estático en la nube

Elige un proveedor. La máquina virtual aloja un sitio para un solo operador y conserva hasta 24 versiones. Un túnel SSH te permite administrar el sitio desde tu equipo. El servicio sigue activo al cerrar el túnel.

> El programa tiene licencia MIT y es gratuito. Los créditos iniciales caducan. Revisa el uso de toda la cuenta, los discos, la IP y el tráfico. Una alerta de presupuesto por sí sola no frena el gasto.

<a id="google-cloud"></a>

### [Google Cloud](https://cloud.google.com/free) · x86-64

**[Compute Engine](https://console.cloud.google.com/compute/instances) → e2-micro · STANDARD · Ubuntu 24.04 LTS · 20 GB `pd-standard` · [IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding)**

Para E2, empieza aquí. Regístrate, crea un proyecto con facturación y habilita Compute Engine e IAP. Elige una VM en us-central1, us-east1 o us-west1. Evita IPv4 externa, NAT y balanceadores. Permite TCP 22 desde 35.235.240.0/20 solo hacia esta VM. Concede al operador permisos de túnel IAP y SSH. Al terminar la prueba necesitarás facturación activa. La cuota mensual compartida cubre las horas de una VM, 30 GB-mes de disco estándar y 1 GB de salida desde Norteamérica hacia destinos aptos, excepto China y Australia.

[Cuotas gratuitas · Google](https://docs.cloud.google.com/free/docs/free-cloud-features) · [IPv4 / IPv6](https://cloud.google.com/vpc/network-pricing) · [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install)

<a id="oracle-cloud"></a>

### [Oracle Cloud](https://www.oracle.com/cloud/free/) · Arm64

**[Compute → Instances](https://cloud.oracle.com/) → VM.Standard.A1.Flex · Ubuntu 24.04 LTS · 1 OCPU · 2 GB RAM · 50 GB**

Para Arm, abre una cuenta y elige tu región principal. Selecciona Ubuntu apto para Always Free y añade tu clave SSH pública. Para SSH directo, revisa el coste de la IP pública y limita TCP 22 a tu IP. La cuenta comparte hasta 2 OCPU y 12 GB de RAM para A1 durante el mes y 200 GB entre discos de arranque y volúmenes en bloque.

La E2 Micro de Oracle puede estar limitada a un solo dominio de disponibilidad. Si falta capacidad en A1, deja el dominio de fallo en automático, prueba una VM menor u otro dominio disponible en la misma región, o espera. PAYG puede cambiar los límites y el soporte, pero no garantiza capacidad y permite cargos.

[Cuotas gratuitas · Oracle · 1 500 OCPU·h / 9 000 GB·h](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/) · [Out of host capacity](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm)

## 1. Prepara el paquete en tu equipo

Extrae el ZIP y abre una terminal en la carpeta de `Cargo.toml`. Ejecuta solo el bloque de tu proveedor, línea por línea. En Windows puedes usar `py`. Guarda el SHA-256 que aparece. El paquete incluye OceanoHub Lite (Rust).

[Descargar ZIP · v0.7.0](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.0.zip) · [Python 3.10+](https://www.python.org/downloads/)

Sustituye `PROJECT_ID`, `VM` y `ZONE` por el ID del proyecto, el nombre de la instancia y la zona. En Oracle, usa la ruta de la clave privada en `KEY` y la IP del servidor en `HOST`.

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

## 2. Instala en la VM

En la sesión SSH comprueba la arquitectura y el archivo recibido.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.0.tar.gz"
```

Si el SHA-256 difiere del de tu equipo, detente. Si coincide, instala en una carpeta nueva y busca **OK**.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.0.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

## 3. Abre el panel privado

En otra terminal de tu equipo deja abierto el túnel correspondiente. Mantén los puertos 3420 y 8080 cerrados a internet. Los enlaces siguientes acceden a la VM por SSH.

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

[OceanoHub](http://127.0.0.1:3420) · [Abrir sitio](http://127.0.0.1:8080)

## 4. Publica y restaura versiones

Obtén la clave en una terminal SSH privada con `sudo cat /var/lib/oceanohub/admin.key`. En el panel, pon nombre a la versión, elige una carpeta pública con `index.html` en la raíz y confirma con la clave. Nunca subas secretos. El límite por versión es de 1.000 archivos y 8 MiB. Activa `inicio` para volver al ejemplo.

| Português (Brasil) | Español |
| --- | --- |
| Nova publicação | Nueva publicación |
| Abrir site | Abrir sitio |
| Ativar | Activar |
| Domínio e HTTPS | Dominio y HTTPS |
| Planejador de VM | Planificador de VM |
| Idioma | Idioma |
| Automático | Automático |

<a id="https"></a>

## 5. Ofrece el sitio por HTTPS

Para recibir visitas necesitas una ruta pública. Revisa su coste, apunta el DNS a la dirección pública, abre solo TCP 80 y 443 para el sitio e instala Caddy. Cambia `site.example.org` por tu dominio en el Caddyfile. Accede al panel solo por SSH.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

[Caddy 2](https://caddyserver.com/docs/install) · [HTTPS](https://caddyserver.com/docs/automatic-https)

Antes de actualizar, guarda una copia privada de `/var/lib/oceanohub`. Al terminar, revisa los discos, las IP reservadas y la facturación. Detener la VM puede dejar recursos de pago.

[🌐 Languages](README.md) · [GitHub](https://github.com/rfosete-ai/oceanohub-community) · [English](../../README.en.md) · [Português](../NUVEM.md)
