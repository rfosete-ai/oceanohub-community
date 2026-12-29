# Como verificar a edição 0.7.1

## Compilar

O servidor é um projeto Cargo independente. Instale Rust estável 1.88 ou posterior e um linker para o sistema. O repositório inclui o planejador pronto. O painel e os catálogos entram na compilação. O processo em execução dispensa o Node.js.

```sh
cargo build --locked --release
./target/release/oceanohub --version
./target/release/oceanohub demo
```

No Windows, o executável fica em `target\release\oceanohub.exe`. Para gerar pacotes Linux, use `rustup target add x86_64-unknown-linux-musl aarch64-unknown-linux-musl` e um linker compatível com cada arquitetura. Os testes do instalador compilam nativamente nos dois tipos de máquina. Use `--binary` em `deploy/prepare.py` se preferir empacotar seu próprio executável estático.

## WordPress, arquivos e guia inicial

Compile o servidor ou informe o caminho do executável em `OCEANO_BIN`. Consulte o [guia de WordPress](WORDPRESS.md). A suíte Python cria pastas temporárias com chamadas simuladas para WP-CLI, systemd e contas. O teste do navegador usa o painel Rust com um estado de loja de exemplo, uma chave descartável e uma fila local. Configure `OCEANO_BROWSER` como na seção [Navegador](#navegador).

```sh
cargo test --locked --test http wordpress_is_opt_in_private_and_serialized
cargo build --locked
python3 -B tools/test_deploy.py
node tools/verify-files.cjs
node tools/verify-start.cjs
node --test
node tools/verify-wordpress.cjs
node tools/verify-languages.cjs
```

No laboratório isolado em Windows foram exercitados os três perfis com WordPress 7.2, WP-CLI 3.0.1, PHP 8.4, MariaDB 11.4 e WooCommerce 11.4.1. O laboratório usou arquivos oficiais verificados, banco em loopback, FastCGI local e certificados de teste sem instalar uma raiz no sistema. A instalação começou pausada. A verificação incluiu alternância de acesso, resposta HTTPS 503 durante a pausa, login, carrinho, ativação de pt_BR, cache de CSS, backup e restauração em bancos separados. O teste do painel Rust usou o mesmo formato de fila e acionou o serviço Python manualmente.

Essa validação não cobre o provisionamento real com sudo, systemd, socket Unix do banco, PHP-FPM Linux, DNS ou certificado público. Em um ambiente Linux dedicado, confira o acesso via túnel, o domínio separado, a pausa e a restauração fora da produção antes de receber usuários. A bateria do instalador estático continua independente.

## Identidade visual da versão 0.7.1

Os testes comparam a marca e o ícone servidos pelo painel com os dois arquivos oficiais. Também verificam as cópias incorporadas ao guia e ao planejador e a separação entre o painel e o site público.

## Validação da versão 0.7.0

- O teste do guia inicial bloqueia a rede e usa o arquivo HTML local. Ele confere os links do Playground, o idioma, as 41 opções de interface, a largura de 320 px, o hash do instalador, os exemplos de túnel e o bloqueio de domínios inválidos. As ligações externas exigem um clique.
- O teste de arquivos usa o executável real com um diretório vazio. Verifica edição simples, envio, texto UTF-8, download, renomeação, conflito entre duas abas, restauração e limites de tela. Arquivos do sistema e chaves ficam fora da pasta pública.
- Em laboratório com Caddy e PHP locais, um certificado sem confiança e um com o nome errado foram recusados. O marcador fechado retornou HTTP 503, o login de teste aberto respondeu 200 e nove caminhos privados deram 404. Este teste usou um domínio local com credenciais de laboratório.

- Em Windows 11 x64, a CLI e o servidor Rust passaram pelos testes de ativação, integridade, isolamento das rotas e permissões de escrita. As suítes do navegador usam o servidor compilado.
- Para testar a migração, use um clone com o histórico da tag `v0.4.0`, Node.js, Python e a compilação nova. Deixe livres as portas 3420 e 8080. Rode `python3 tools/verify_upgrade.py --binary target/release/oceanohub`. No Windows, acrescente `.exe` ao caminho.
- O teste cria duas publicações com a versão antiga, compara todos os arquivos depois da leitura com a nova, restaura uma publicação e cria outra em Rust. O servidor antigo abre a nova publicação e restaura a segunda. O teste exige que a chave continue idêntica. O estado temporário é descartado no final.
- O parâmetro opcional `--benchmark` executa seis lotes de 60 consultas locais sequenciais por servidor, alternando página pública, painel e métricas. O primeiro lote aquece o processo. As medianas de tempo e memória residente variam conforme o computador, o sistema, o tráfego e os arquivos.
- Consulte o [resultado da integração contínua](https://github.com/rfosete-ai/oceanohub-community/actions/workflows/test.yml) para verificar o ambiente de cada compilação. As verificações em Ubuntu usam máquinas temporárias do GitHub. A versão 0.7.0 não provisiona recursos na sua conta da Oracle ou do Google.

### Medição local histórica da 0.6.0

Em uma execução no Windows 11 x64 com Node.js 24.22.3 e Rust 1.101.0 em modo release, o teste de compatibilidade acima registrou os seguintes valores. O servidor da 0.6.0 reutiliza uma leitura de métricas por até 900 ms. As medições de memória são as informadas pelo próprio processo no fim de cada lote.

| Servidor | Mediana da memória residente | Mediana do tempo para 60 consultas |
| --- | --- | --- |
| 0.4.0 | 62,40 MiB | 264,44 ms |
| 0.6.0 | 15,61 MiB | 182,80 ms |

O cenário usa duas publicações pequenas, um cliente local e o mesmo computador para as duas versões. Meça de novo na sua máquina com os arquivos do seu site antes de dimensionar a VM. O teste opcional também passou com Caddy 2.11.9 e certificado local no Windows.

## Laboratório anterior da versão 0.3.0

O laboratório usou duas máquinas virtuais locais emuladas com QEMU. Cada uma recebeu uma imagem Ubuntu Server minimal 24.04.5 LTS, uma CPU virtual, disco virtual de 6 GiB, um pacote offline do OceanoHub com Node.js 24.24.0 e o Caddy 2.11.9.

| Verificação | ARM64 · 2 GiB de RAM | x86-64 · 1 GiB de RAM |
| --- | --- | --- |
| Conferência do pacote, instalação e inicialização pelo systemd | Passou | Passou |
| Painel, métricas e isolamento das rotas administrativas | Passou | Passou |
| Chave, rejeição de arquivos privados e publicação de um site | Passou | Passou |
| Ativação de uma versão anterior e remoção de uma inativa | Passou | Passou |
| Redirecionamento, certificado local e igualdade do HTML em HTTPS | Passou | Passou |
| Reinstalação preservando chave e conteúdo ativo | Passou | Passou |
| Recuperação do serviço após simular falha do novo painel | Passou | Passou |
| Atualização da edição 0.2.0 para a 0.3.0 preservando a chave e o site | Passou | Não executada |

As máquinas simulam as arquiteturas e os limites de memória indicados no guia. A validação em contas reais da Oracle e do Google, a emissão de certificado público, a capacidade sob carga e os custos de cada provedor permanecem em aberto. As capturas da galeria usam indicadores ilustrativos.

## Código e instalador

Na pasta do projeto, com Rust 1.88+, Node.js 22.17+ ou 24 e Python 3.10+, rode os comandos abaixo. No Windows, use `py` se necessário.

```sh
cargo fmt --all -- --check
cargo clippy --locked --all-targets -- -D warnings
cargo test --locked
cargo build --locked
node --test
python3 tools/test_deploy.py
```

Os testes usam pastas temporárias. A suíte Python simula operações privilegiadas e inclui uma atualização que falha de propósito. O resultado final esperado é `OK`. A suíte Rust verifica publicação, acesso ao painel, restauração, integridade, limites e reabertura dos dados. Os testes Node verificam a interface, os idiomas e os guias. Para usar uma compilação diferente da padrão, defina `OCEANO_BIN` com o caminho absoluto do executável.

## Pacotes para publicação

O script `tools/release.py` monta os pacotes a partir dos alvos `x86_64-pc-windows-gnu`, `aarch64-unknown-linux-musl` e `x86_64-unknown-linux-musl`, com avisos das dependências e SHA-256. Rode `cargo build --locked --release --target ALVO` para cada um. Na máquina de empacotamento use `python3 tools/release.py --output dist` com uma pasta vazia e os documentos da biblioteca padrão do Rust instalados. Se os artefatos estiverem fora de `target/`, indique o caminho com `--target-dir`. O pacote inclui apenas os arquivos previstos. O script gera `install.sh` com os hashes dos pacotes Linux e `oceanohub-start.html` com o hash do instalador. Compare esses arquivos com `deploy/bootstrap.sh` e `docs/start.html` antes de publicar. Para testar um conjunto local, use `node tools/verify-start.cjs dist/oceanohub-start.html dist/install.sh`. Mantenha o mesmo conteúdo na tag e na distribuição.

## Navegador

O teste opcional usa o pacote `playwright` disponível no ambiente de desenvolvimento e um navegador Chromium já instalado. O servidor de demonstração usa uma porta efêmera, um perfil descartável e uma chave temporária. Os testes foram executados no Windows 11 com Chrome nas larguras de 320, 390, 768, 1.024 e 1.320 pixels.

```sh
export OCEANO_BROWSER=/caminho/do/navegador
node tools/verify-ui.cjs
node tools/verify-languages.cjs
```

No PowerShell, use o caminho do seu executável.

```powershell
$env:OCEANO_BROWSER = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
node tools/verify-ui.cjs
node tools/verify-languages.cjs
```

A execução normal consulta as métricas do processo local. Acrescente `--screenshots` a `node tools/verify-ui.cjs` somente para atualizar as imagens em `docs/` com dados de exemplo. O script valida que o campo da chave está vazio antes de salvar as imagens.

## Serviço e HTTPS

1. Prepare uma VM **descartável**, siga o [guia](NUVEM.md) e execute `python3 deploy/check.py`. Verifique se o serviço está ativo e guarde o SHA-256 exibido para comparação.
2. Publique uma pasta de exemplo diferente, volte à versão inicial e reative a nova versão. Verifique se o HTML servido acompanha cada mudança.
3. Execute `python3 deploy/local_https.py` com o Caddy disponível. Confira o redirecionamento para `https://localhost:8443`, a validade do certificado local, a igualdade do HTML e o isolamento das métricas. O processo temporário é encerrado ao final.
4. Reinstale o pacote e confirme a versão ativa, o conteúdo e a validade da chave existente. A chave jamais deve aparecer em um relatório.
5. Para reproduzir a recuperação, use somente a VM descartável. Em **outra cópia** do pacote extraído, substitua o `ExecStart` do arquivo `deploy/oceanohub.service` por `ExecStart=/usr/bin/false`. Atualize a partir dessa cópia. O comando deve falhar e o serviço anterior voltar a responder. Verifique novamente o programa instalado, o HTML e a chave. Não modifique a pasta ativa para simular a falha.

O [fluxo de integração contínua](../.github/workflows/test.yml) testa a CLI em Windows e Linux e a reinstalação em Ubuntu x86-64 e ARM64. O teste local de HTTPS é uma etapa separada.
