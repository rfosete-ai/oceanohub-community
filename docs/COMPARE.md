# What should I use? / Qual ferramenta usar?

## Hosting panels · Painéis de hospedagem

| Painel e requisitos | Licença | RAM do servidor | Quando escolher |
|---|---|---|---|
| [OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/) | MIT | Sem mínimo validado | Um site estático, histórico de versões e restauração local |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | Pago | 2 GB no Ubuntu | Uma conta de hospedagem com e-mail e bancos de dados |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | Pago | 1 GB + 1 GB de swap no Linux | Até 10 domínios em um painel |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | Grátis ou Pro | 512 MB | Configurar uma pilha LAMP ou LEMP pela interface |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | Grátis | 1 GB sem SpamAssassin e ClamAV | Hospedagem com DNS, e-mail e backups |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | Grátis | 2 GB | Sites estáticos e aplicações em PHP ou Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | Grátis em servidor próprio | 2 GB recomendados | Deploy por Git e contêineres |

Compare published requirements, not idle memory. OceanoHub serves a single static site with local rollback. For multiple domains, dynamic apps, email or Git-based container deployments, consider the alternatives above. Check current terms for [cPanel](https://store.cpanel.net/store/cpanel-licenses/), [Plesk](https://www.plesk.com/pricing/), [aaPanel](https://brandnew.aapanel.com/new/pricing.html) and [CloudPanel](https://www.cloudpanel.io/docs/v2/introduction/).

A Community atende a um site estático. Para e-mail, bancos de dados ou vários domínios, considere o escopo dos painéis comerciais. A licença MIT é gratuita. Servidor, armazenamento, domínio e tráfego podem ter custos em qualquer opção.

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

Os números de RAM da tabela de painéis são requisitos ou recomendações para a máquina inteira. Os 15,61 MiB medidos acima são apenas do processo do OceanoHub. Não use esses números para calcular uma vantagem percentual. Os tempos dos outros painéis continuam sem medição. Uma restauração local também não substitui um backup externo.

### Release checks · 2026-12-26

[GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) allows up to 1,000 assets under 2 GiB each. This preview uses five files. [GitHub Actions](https://docs.github.com/en/actions/concepts/billing-and-usage) uses standard hosted runners for this public repository.
