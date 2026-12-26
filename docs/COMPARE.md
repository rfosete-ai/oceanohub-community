# What should I use? / Qual ferramenta usar?

## Hosting panels · Painéis de hospedagem

| Painel e requisitos | Licença | RAM do servidor | Quando escolher |
|---|---|---|---|
| [OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/) | MIT | 208 MiB em laboratório | Um site estático, histórico de versões e restauração local |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Pago | 2 GB no Ubuntu | Uma conta de hospedagem com e-mail e bancos de dados |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Pago | 1 GB + 1 GB de swap no Linux | Até 10 domínios em um painel |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Grátis ou Pro | 512 MB | Configurar uma pilha LAMP ou LEMP pela interface |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Grátis | 1 GB sem SpamAssassin e ClamAV | Hospedagem com DNS, e-mail e backups |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Grátis | 2 GB | Sites estáticos e aplicações em PHP ou Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Grátis em servidor próprio | 2 GB recomendados | Deploy por Git e contêineres |

OceanoHub lists the smallest tested guest. Other entries use published requirements or recommendations. OceanoHub serves a single static site with local rollback. For multiple domains, dynamic apps, email or Git-based container deployments, consider the alternatives above. Check current terms for [cPanel](https://store.cpanel.net/store/cpanel-licenses/), [Plesk](https://www.plesk.com/pricing/), [aaPanel](https://brandnew.aapanel.com/new/pricing.html) and [CloudPanel](https://www.cloudpanel.io/docs/v2/introduction/).

A Community atende a um site estático. Para e-mail, bancos de dados ou vários domínios, considere o escopo dos painéis comerciais. A licença MIT é gratuita. Servidor, armazenamento, domínio e tráfego podem ter custos em qualquer opção.

<details>
<summary>Testes de laboratório no GitHub</summary>

### Linux VM lab · 26/12/2026

Debian 12 genericcloud x86-64, QEMU/KVM, 2 vCPUs, 2.048 MiB, disco virtual de 24 GiB, sem swap. Cada painel ficou em uma VM separada, sem sites de clientes. O OceanoHub usou a instalação offline. Os pacotes dos concorrentes vieram dos instaladores públicos disponíveis na data do teste.

| Painel | VM antes | VM após 20 s | 60 acessos ao painel |
|---|---:|---:|---:|
| OceanoHub Community | 210 MiB | 233 MiB | 25,41 ms |
| CloudPanel | 232 MiB | 811 MiB | 2.719,22 ms |
| Coolify | 248 MiB | 880 MiB | 4.654,35 ms |
| aaPanel | 243 MiB | 380 MiB | Incompleto (HTTP 404) |

O HestiaCP ficou sem medição final porque a instalação não terminou durante o teste. A página do aaPanel respondeu HTTP 404 no primeiro acesso pela URL local configurada. Não atribuímos tempo ao lote. A Community respondeu por HTTP local. CloudPanel usou HTTPS local e Coolify usou HTTP com redirecionamentos permitidos. O cliente manteve cookies. Os trabalhos de menor memória e lotes incompletos podem deixar a execução geral vermelha. Consulte cada job individualmente.

**Como ler.** Memória da VM = MemTotal − MemAvailable em /proc/meminfo, truncada em MiB. Inclui o sistema e serviços auxiliares. Duas fotos por VM, sem medir o pico. O tempo é a mediana de cinco lotes de 60 GETs locais sequenciais após descartar um lote de aquecimento. Medimos o HTML de entrada sem autenticação, sem carregar imagens ou executar JS. TLS, redirecionamentos, conteúdo e serviços padrão variam. Tempos menores não demonstram superioridade em hospedagem. Não comparamos operações de publicação ou recuperação de outros painéis sem um fluxo nativo equivalente.

**OceanoHub 0.6.0.** 208 MiB foi a menor configuração que completou instalação, 360 acessos e seis ciclos de publicação e restauração. Com 192 MiB, o systemd recusou recarregar os serviços por falta de espaço em /run. Não testamos de 193 a 207 MiB. O resultado vale para esta VM de laboratório e não define o mínimo para produção. A instalação offline usa o pacote verificado da release. O teste publica seis versões de 1 MiB e restaura a página inicial após cada publicação, verificando o conteúdo por HTTP. Reserve folga para atualizações, HTTPS e acessos simultâneos.

[208 e 216 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272) · [224, 256 e 2.048 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931072985) · [Lab scripts](../tools/panel-lab/) · [Public runners](https://docs.github.com/en/actions/concepts/billing-and-usage) · [First trial](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51930264044) · [192 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51930445523) · [Session trial](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51930812507)

</details>

### Local run · Teste local

Windows 11 x64, Node 24.22.3 and Rust 1.101.0 release. One warm-up batch followed by five measured batches of 60 sequential loopback GETs covering the site, dashboard and metrics. Median elapsed time and process RSS follow. See [reproduction steps](TESTES.md).

| Version | 60 requests | RSS |
|---|---:|---:|
| 0.4.0 Node | 264.44 ms | 62.40 MiB |
| 0.6.0 Rust | 182.80 ms | 15.61 MiB |

The Rust version caches metrics for up to 900 ms. This measures whole versions on one PC. Results do not isolate the language or predict internet latency. No commercial panels were timed. To compare panels fairly, use identical isolated VMs and site files, time setup to first HTTP 200, publication and rollback to a verified file hash. Record failures, idle RSS and median time across five clean runs.

### Publication and recovery · Publicação e restauração

Run `python tools/bench_publish.py /path/to/oceanohub` from the source tree with ports 3420 and 8080 free. Use the release binary. One warm-up pair, then five runs, each including CLI startup and verification of the full HTTP response over loopback. The server stays running. The input is one uncompressed 1 MiB index.html with a repeated digit. The previous page is four bytes. No browser upload, DNS, TLS or external network.

| 0.6.0 Windows x64 | Five runs (ms) | Median |
|---|---|---:|
| Publish | 189.27, 125.57, 108.17, 154.50, 117.40 | 125.57 ms |
| Restore | 84.07, 46.81, 36.03, 44.80, 38.67 | 44.80 ms |

Os números de RAM da tabela de painéis são requisitos ou recomendações para a máquina inteira. Os 15,61 MiB medidos acima são apenas do processo do OceanoHub. Não use esses números para calcular uma vantagem percentual. Os tempos de publicação e restauração dos outros painéis continuam sem medição. Uma restauração local também não substitui um backup externo.

### Release checks · 2026-12-26

[GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) allows up to 1,000 assets under 2 GiB each. This preview uses five files. [GitHub Actions](https://docs.github.com/en/actions/concepts/billing-and-usage) uses standard hosted runners for this public repository.
