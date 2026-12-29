# OceanoHub Community · Español

> **OceanoHub funcionó con solo 208 MiB de RAM**
>
> En una máquina virtual con Debian 12 y sin memoria de intercambio, la versión 0.6.0 atendió 360 solicitudes HTTP. En cada uno de los seis ciclos publicó una página de 1 MiB y restauró la versión anterior. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[Guía de instalación](../cloud/es.md) · [Demostración](https://oceanohub.com/apps/oceanohub-community/demo/) · [Planificador de VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · Sitio web · Blog · Tienda](../WORDPRESS.md)** · Usa otro dominio o subdominio. La tienda instala WooCommerce sin activar los pagos. [📷](../GALERIA.md#wordpress)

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
