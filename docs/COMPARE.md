# What should I use? / Qual ferramenta usar?

## Hosting panels · Painéis de hospedagem

| Tool | License and scope | When it fits |
|---|---|---|
| OceanoHub Community 0.6.0 | MIT, one static site per server | Publish HTML, inspect resource usage and restore a previous build |
| [cPanel Solo Cloud](https://store.cpanel.net/store/cpanel-licenses/) | Paid, one hosting account | Manage hosting for an account that also needs email or databases |
| [Plesk Web Admin](https://www.plesk.com/pricing/) | Paid, up to ten domains | Administer several domains together |

A Community atende a um site estático. Para e-mail, bancos de dados ou vários domínios, considere o escopo dos painéis comerciais. A licença MIT é gratuita. Servidor, armazenamento, domínio e tráfego podem ter custos em qualquer opção.

### Local run · Teste local

Windows 11 x64, Node 24.22.3 and Rust 1.101.0 release. One warm-up batch followed by five measured batches of 60 sequential loopback GETs covering the site, dashboard and metrics. Median elapsed time and process RSS follow. See [reproduction steps](TESTES.md).

| Version | 60 requests | RSS |
|---|---:|---:|
| 0.4.0 Node | 264.44 ms | 62.40 MiB |
| 0.6.0 Rust | 182.80 ms | 15.61 MiB |

The Rust version caches metrics for up to 900 ms. This measures whole versions on one PC. Results do not isolate the language or predict internet latency. No commercial panels were timed. To compare panels fairly, use identical isolated VMs and site files, time setup to first HTTP 200, publication and rollback to a verified file hash. Record failures, idle RSS and median time across five clean runs.

## Claude Code vs Codex CLI

Historical results from [Terminal-Bench 2.1](https://www.tbench.ai/news/terminal-bench-2-1) for two specific agent/model combinations.

| Agent | Model | Tasks resolved, TB 2.0 | TB 2.1 | Elapsed time on OceanoHub |
|---|---|---:|---:|---|
| Claude Code | Opus 4.6 | 58.0% | 70.1% | Unmeasured |
| Codex CLI | GPT-5.3-Codex | 73.3% | 79.1% | Unmeasured |

Compare within a single column. The benchmark changed between editions. These scores measure completion, not speed. Neither agent is required to run the panel.

No Terminal-Bench 2.1, a diferença foi de 9 pontos percentuais nessas configurações. Não há medição de tempo dos agentes neste projeto. Para comparar, parta do mesmo commit em cópias limpas e peça a cada agente que adicione um teste de restauração na demonstração. Fixe versões, permissões e limite de tempo. Alterne a ordem em cinco rodadas e registre segundos até o primeiro teste válido, falhas, intervenções e custo por sucesso. Não execute testes pagos sem orçamento autorizado.

### Release checks · 2026-12-26

[GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) allows up to 1,000 assets under 2 GiB each. This preview uses five files. [GitHub Actions](https://docs.github.com/en/actions/concepts/billing-and-usage) uses standard hosted runners for this public repository.
