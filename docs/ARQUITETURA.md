# Arquitetura da edição Community Lite

OceanoHub Community oferece um fluxo de publicação do [OceanoHub original](https://oceanohub.com/) em uma edição livre para um site estático com um WordPress opcional em outro domínio. O código da versão completa permanece privado. Esta árvore compila sozinha, com licença MIT e sem credenciais ou conexão a um plano de controle externo.

| Componente | Responsabilidade |
| --- | --- |
| `src/cli.rs` | Validação dos comandos, diretório de estado e geração do bloco Caddy |
| `src/releases.rs` e `src/files.rs` | Manifestos compatíveis com a 0.4.0, publicação, integridade e restauração |
| `src/web.rs` | Dois servidores HTTP locais com Tokio e Hyper, limites por porta e uma escrita por vez |
| `templates/panel.html` e `src/panel.rs` | Renderização inicial em Rust via Askama com escape de HTML |
| `src/metrics.rs` | Leituras da máquina e do processo, com intervalo mínimo de 900 ms |
| `src/ui.js`, `src/ui.css` e módulos do navegador | Diálogos, idioma, atualização de métricas e prévia do domínio |
| `build.rs` | Inclui catálogos JSON de `locales/` no executável |
| `deploy/` | Ferramentas Python para preparar o pacote, instalar o serviço e conferir o acesso |
| `src/wordpress.rs` | Estado validado e entrega atômica de uma solicitação por vez |
| `deploy/wordpress/` | Preparo administrativo separado e serviço local acionado pelo systemd |

```text
Operador via SSH → CLI ou painel → validação → release-ID/files + release.json
                                           ↓
                               troca de active.json
                                           ↓
Visitante → HTTPS opcional → 127.0.0.1:8080 → arquivo verificado
Operador  → túnel SSH     → 127.0.0.1:3420 → histórico, métricas e publicação
```

## Decisões e limites

- Um operador confiável em uma VM dedicada. A CLI usa permissões do sistema. O painel exige Host local, origem exata, corpo JSON e chave ao receber POST em `/change`, `/files` e `/wordpress`. As alterações do site estático criam uma publicação, ativam uma versão ou removem uma inativa. A porta pública do site aceita GET e HEAD.
- A CLI gera um manifesto com SHA-256 e verifica os bytes na ativação. A publicação usa diretório temporário, renomeação e um registro de ativação. A leitura verifica novamente o arquivo. Isso detecta inconsistências, mas não autentica um autor que possa modificar o manifesto.
- O processo HTTP lê o disco a cada pedido, dispensando um banco e invalidação de cache. O custo cresce com a quantidade de arquivos. O painel consulta /metrics a cada cinco segundos. CPU, RAM e disco representam o sistema. RSS e tempo ativo representam o processo do OceanoHub.
- Separe fontes e estado. Arquivos ocultos, links, tipos não suportados e nomes ambíguos são recusados. Não use diretórios graváveis por terceiros.
- Se uma escrita for interrompida, verifique se não há outro publicador. Preserve o estado antes de remover manualmente um writer.lock órfão. Rode list e activate com uma versão conhecida. A ativação recupera o registro pendente. Não edite active.json.
- O serviço é para sites pequenos. Não há alta disponibilidade nem troca coordenada de todos os pedidos de uma página. Use nomes versionados para recursos e teste sob carga antes de receber tráfego público.

## Edição pelo navegador

`POST /files` lê a publicação ativa com os caminhos validados pelo manifesto. A chave não vai na URL. O rascunho vive na memória da aba. O navegador escapa o texto da página simples e só reabre o próprio modelo como formulário. Edições em código usam texto puro. Ao salvar, o servidor compara o hash do registro de ativação inicial com o do registro atual sob o bloqueio de escrita. Uma mudança concorrente resulta em HTTP 409. Uma edição bem-sucedida cria outra publicação, preservando a anterior. A transferência [SFTP](FILES.md) é independente desse fluxo.

## Instalação e dados

| Área | Onde fica | O que muda |
| --- | --- | --- |
| Programa instalado | `/opt/oceanohub` | O executável Rust inclui painel, catálogos e planejador |
| Dados na VM | `/var/lib/oceanohub` | Chave, manifestos, versões e ponteiro ativo permanecem entre atualizações |
| Serviço | `/etc/systemd/system/oceanohub.service` | Executa como `oceano`, com limite de memória de 256 MiB |
| CLI no computador | `OCEANO_HOME` ou `.oceano` | Dados da instância administrada pelo terminal |
| Demonstração | `.oceano-demo` | Dados independentes, criados ao executar `oceanohub demo` |

O instalador guarda o programa e a unidade anteriores durante a troca. Antes de concluir, verifica o estado do serviço e as respostas HTTP do painel e do site. Se a atualização falhar, tenta restaurar os dois componentes e repete as verificações. Mantenha uma cópia independente dos dados antes de atualizar uma instalação em uso.

## Conexões

| Porta | Uso | Acesso |
| --- | --- | --- |
| 3420 | Painel, histórico e métricas | 127.0.0.1, via túnel SSH em uma VM |
| 8080 | Conteúdo estático | 127.0.0.1, via proxy para acesso externo |
| 8081 e 8443 | Redirecionamento HTTP e HTTPS de teste | Apenas durante `local_https.py`, em loopback |
| 80 e 443 | Site com domínio real | Opcionais, no Caddy instalado e configurado pelo operador |

O formulário de domínio e `oceanohub domain` geram o mesmo bloco de Caddyfile, em JavaScript no navegador e em Rust na CLI. Os dois geram apenas texto. O DNS, o certificado do domínio real e as regras de rede são geridos fora do painel.

## Idioma e planejador

O painel privado usa `Accept-Language` para a primeira resposta e `navigator.languages` para acompanhar as preferências do navegador. O módulo `src/language.mjs` seleciona um catálogo permitido de `locales/`. Quando não há correspondência, usa inglês. A direção muda junto com o idioma. Os erros de gravação usam códigos para traduzir a mensagem sem expor detalhes do servidor.

Ao mudar o idioma, apenas o código da preferência é salvo em `oceanohub.language.v1` no navegador. A opção automática remove essa chave. Na falta de armazenamento persistente, a preferência pode durar uma sessão ou somente a página atual.

O caminho `/planner` no painel compartilha a origem do painel. O HTML também funciona aberto do disco e contém todo o código de cálculo e os textos de que precisa. O gerador `tools/build-planner.mjs` calcula o hash do script para a política de segurança da página. O site publicado pelo usuário continua isolado das rotas internas do painel.

## Primeiro acesso

O guia `docs/start.html` inclui os catálogos necessários, o gerador de comandos e uma política de conteúdo com hash do script. O guia não consulta a nuvem nem abre a demonstração sem um clique. O empacotador prepara primeiro os arquivos Linux, fixa os hashes no instalador e então fixa o hash desse instalador no guia. O ZIP do Windows inclui uma cópia idêntica do guia. No Windows, sem argumentos e com terminal interativo, o executável abre o navegador só depois de obter as duas portas locais disponíveis.

## WordPress opcional em outro domínio

```text
Operador → túnel SSH → painel Rust → POST /wordpress → inbox/request.json
                                                     ↓ systemd.path
Painel ← GET /wordpress ← status/status.json ← serviço oceano-wp → WP-CLI
Visitante → Caddy → marcador de acesso → PHP-FPM dedicado → MariaDB local
```

Por padrão o serviço estático não inicia PHP ou MariaDB. Somente `serve` lê `OCEANO_WORDPRESS`. Na demonstração e na ausência da integração a rota privada responde `null` e a tela oferece a preparação. Na máquina preparada, a chave, o tipo JSON, o host e a origem são verificados antes de aceitar um comando. Há um único pedido de até 256 bytes, com ação e revisão. O instalador recebe um domínio por SSH. A API não aceita domínio, comandos de sistema, caminhos, senhas ou argumentos de plugins.

O diretório de entrada usa o grupo `oceano-wp-bridge`. A conta do painel pode ler o estado e gravar na entrada. O serviço de trabalhos e o PHP-FPM usam `oceano-wp`. A unidade confere novamente o estado e a revisão. A pausa retira o marcador lido pelo Caddy e pelo PHP. O proxy permite cache de um dia para arquivos estáticos existentes com extensões selecionadas. Carrinho, login e checkout não recebem essa regra. Só as versões do site estático passam pelo manifesto do Community.

[Instalação e recuperação](WORDPRESS.md) · [Limites de segurança](../SECURITY.md)

## Como validar uma atualização

Teste publicar duas versões diferentes, reiniciar o processo, voltar para a primeira e ler o site. Confirme que o painel não responde na interface pública. A ferramenta `tools/verify_upgrade.py` usa o código publicado da 0.4.0, confere o estado antes e depois de abrir a 0.7.1 e testa o caminho de volta. Registre a versão do OceanoHub, arquitetura, número de arquivos e memória em repouso e sob carga ao reportar resultados.
