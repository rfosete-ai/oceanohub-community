<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · Español

**[WordPress · 0.7.1 · Sitio web · Blog · Tienda](../WORDPRESS.md)** · Usa otro dominio o subdominio. La tienda instala WooCommerce sin activar los pagos. [📷](../GALERIA.md#wordpress)

**[Descargar · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Archivos · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**Probar gratis** · Prueba temporal en el navegador sin dominio ni servidor. Usa datos ficticios y exporta antes de cerrar o recargar.

**Usar mi servidor** · Sitio web / Blog · 1 GiB · Tienda · 2 GiB. Prepara la VM una vez por SSH. La memoria indicada es estimada. Comprueba los costes antes de ampliar los recursos.

### Sitio estático · 0.6.0

> **OceanoHub funcionó con solo 208 MiB de RAM**
>
> En una máquina virtual con Debian 12 y sin memoria de intercambio, la versión 0.6.0 atendió 360 solicitudes HTTP. En cada uno de los seis ciclos publicó una página de 1 MiB y restauró la versión anterior. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Guía de instalación](../cloud/es.md) · [Demostración](https://oceanohub.com/apps/oceanohub-community/demo/) · [Planificador de VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## Comparativa de paneles de alojamiento

| Panel | Licencia | RAM del servidor | Uso habitual |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | Gratis · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | Un sitio estático con restauración de versiones |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | De pago | 2 GB (Ubuntu) | Una cuenta con correo y bases de datos |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | De pago | 1 GB + 1 GB swap (Linux) | Hasta 10 dominios |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Gratis o Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Gratis | 1 GB (sin SpamAssassin + ClamAV) | DNS, correo y copias de seguridad |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Gratis | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Gratis en servidor propio | 2 GB (recomendados) | Despliegues con Git y contenedores |

208 MiB fue la menor cantidad de RAM con la que la máquina virtual superó la prueba. En producción puede hacer falta más memoria. Las demás cifras son requisitos o recomendaciones de los proveedores. [Método de prueba y fuentes](../COMPARE.md)

OceanoHub Community es la edición Lite gratuita y de código abierto de [OceanoHub](https://oceanohub.com/). La versión completa sigue siendo privada. Puedes mejorar esta edición en Rust y [enviar tus cambios](../../CONTRIBUTING.md).
