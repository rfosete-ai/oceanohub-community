# WordPress + WooCommerce · Community

[Português](#portugues) · [English](#english) · [Comandos / Commands](#commands) · [Telas / Screens](https://github.com/rfosete-ai/oceanohub-community/blob/main/docs/GALERIA.md#wordpress)

<a id="portugues"></a>
## Português

O Community instala o software livre do [WordPress.org](https://br.wordpress.org/download/) no seu servidor. Você usa o painel administrativo do seu próprio site, sem assinatura do WordPress.com. A opção **Loja** também instala o [WooCommerce](https://br.wordpress.org/plugins/woocommerce/). Domínio, infraestrutura e serviços opcionais podem ter custo.

### Primeiro teste sem servidor

1. [Baixe o guia da 0.7.1](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html) e abra o arquivo HTML no navegador. O guia também está no ZIP do Windows como `Start.html`. Ele funciona sem conexão até você abrir um link. O domínio digitado fica na página.
2. Escolha **Site**, **Blog** ou **Loja** e clique em **Testar grátis**. O [Playground oficial](https://developer.wordpress.org/playground/handbook/web-instance/) baixa o WordPress e, para a loja, o WooCommerce. Use dados fictícios. Para guardar o teste, exporte o ZIP antes de fechar ou recarregar a aba. A instalação no servidor começa vazia e exige configuração própria.
3. Se uma página com título e texto resolver, experimente o [editor de arquivos](FILES.md). A versão Windows pode ser aberta com dois cliques e cria os dados na pasta da demonstração.

### Publicar no meu domínio

**Servidor novo.** O guia requer uma máquina Ubuntu 24.04 dedicada, sem sites ou bancos existentes. Em **Usar meu servidor**, confira os [custos e limites do provedor](https://github.com/rfosete-ai/oceanohub-community/blob/v0.7.1/docs/NUVEM.md). A licença do painel é gratuita. A conta, o domínio, IP, tráfego e armazenamento podem ter custo. Os perfis privados do projeto começam sem IP público. Eles servem para o painel privado e precisam de conectividade adicional para este assistente. Uma e2-micro fica abaixo do planejamento de memória da loja.

- Reserve ao menos 3 GiB livres para a instalação e espaço extra para fotos, atualizações e backups. Deixe disponíveis HTTP e HTTPS nas portas TCP 80 e 443. Mantenha o SSH restrito a você. Deixe 3420, 8080 e 3306 fora da internet.
- No provedor do domínio, aponte o registro **A** do nome escolhido para o IPv4 público da máquina. Só adicione **AAAA** quando o IPv6 também funcionar. Para o assistente, o endereço precisa chegar ao Caddy da VM. Confira o destino no console do provedor. Um IP público de outro computador também passa na checagem de formato.
- Revise o [instalador](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/install.sh) e os [hashes](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS). Use o usuário e a chave SSH da máquina e confira a identidade do host. No terminal do servidor, cole o comando produzido pelo guia. Ele confere o instalador e o pacote e instala o painel. Para preparar o WordPress, compare os IPs mostrados com o servidor, digite `OK` e informe o e-mail do administrador. Se cancelar nessa etapa, o painel pode já estar instalado.
- Em outro terminal do seu computador, mantenha o túnel aberto. Ajuste o usuário `ubuntu` se necessário. Abra [WordPress no painel privado](http://127.0.0.1:3420/#wordpress). No primeiro terminal, consulte a chave com `sudo cat /var/lib/oceanohub/admin.key`. Guarde-a em local seguro. Continue no passo 3 abaixo.

**Já instalei o painel.** Para adicionar o módulo a uma VM dedicada com Community 0.7.1 e sem outro servidor web ou banco, use o comando da aba **WordPress**. Você pode acrescentar `--check` ao comando de `guided.py` para só verificar os pré-requisitos. Se já existem serviços ou dados, interrompa o preparo automático e peça a um administrador para revisar a [instalação manual](#commands). Preserve as configurações e cópias existentes.

A edição Community aceita um WordPress novo por máquina, além do site estático. Use um domínio ou subdomínio diferente para cada site. O assistente não importa nem substitui instalações existentes. Cada perfil começa pausado e desestimula a indexação por buscadores durante a preparação.

| Perfil | Primeira página | Ponto de partida para planejar a VM |
| --- | --- | --- |
| Site | Página inicial editável no WordPress | 1 GiB |
| Blog | Publicações recentes | 1 GiB |
| Loja | WooCommerce em modo de preparação, sem configurar pagamentos | 2 GiB |

Esses valores são estimativas para pouco tráfego. A medição de **208 MiB** do Community cobre somente o servidor estático da versão 0.6.0. PHP, MariaDB, extensões, backups e compilações consomem recursos adicionais. Confira o saldo de RAM e disco e a franquia do provedor. Uma VM pequena pode ficar sem memória ao compilar ou durante picos de pedidos. Use uma máquina de compilação que já tenha, com a mesma arquitetura, se necessário. O painel não cria VMs, aumenta recursos, compra domínios ou contrata serviços.

### Preparar e administrar pelo painel

1. Se o painel foi instalado antes do WordPress, use o túnel SSH e passe ao passo 2. Se já concluiu o preparo pelo guia, passe ao passo 3.
2. No painel pelo túnel SSH, abra **WordPress**. Informe o domínio sem protocolo nem caminho. A opção **Automático** sugere o idioma do painel. Escolha outro idioma para a instalação se desejar. Confira o comando gerado e os pré-requisitos antes de executá-lo. Após o preparo, atualize a aba. O comando da aba pressupõe que o Community está instalado na máquina de destino.
3. Selecione **Site**, **Blog** ou **Loja**, clique em **Instalar** e confirme com a chave do painel. O serviço baixa e verifica o núcleo. Para uma loja, ele instala o WooCommerce e tenta obter a tradução disponível. Espere **Pausado**. Se houver falha, confira o diagnóstico e repita o mesmo perfil. Nunca introduza arquivos de outro site na pasta vazia.
4. Confira o HTTPS. Antes de retomar, combine uma janela de acesso ou restrinja o host no proxy se o conteúdo tiver de permanecer privado. **Retomar** abre o endereço público e o WP Admin. Use **Primeiro acesso por SSH**, entre com a senha inicial, troque-a e guarde-a no seu gerenciador de senhas. Depois de validar o novo acesso, retire o arquivo inicial do servidor. Nunca cole essa senha no painel Community.
5. Edite páginas, temas, extensões e atualizações no **WP Admin**. Revise o e-mail de administração e o envio de mensagens. Para a loja, confira catálogo, impostos, estoque, entrega, política de privacidade, pagamento e pedido de teste antes de sair do modo de preparação do WooCommerce. Ative a indexação quando estiver pronto em **Configurações → Leitura**. O idioma do WordPress pode ser alterado em **Configurações → Geral**.

**Verificar** consulta versões, compara os arquivos do núcleo e do WooCommerce com os originais e exige o plugin ativo na loja. No modo guiado, o teste local de HTTPS confere o nome e o certificado do servidor antes de liberar o acesso. Se o login não responder com sucesso, o assistente fecha o acesso novamente. Confira também o site a partir de uma rede externa. Se faltar um pacote de tradução, atualize o idioma no WP Admin. **Pausar** retorna HTTP 503 para o WordPress inteiro, inclusive login, mídia e callbacks de pedidos. O banco e os arquivos permanecem no lugar. O site estático continua independente. **Backup** cria uma cópia local. Consulte [recuperação](#recovery) antes de atualizar. Os botões nunca executam comandos arbitrários.

<a id="english"></a>
## English

Community installs the open-source software from [WordPress.org](https://wordpress.org/download/) on your server. You manage it through your own site's dashboard without a WordPress.com subscription. **Store** also installs [WooCommerce](https://wordpress.org/plugins/woocommerce/). Domains, hosting and optional services may cost money.

### Try it without a server

[Download the 0.7.1 starter](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html) or open `Start.html` from the Windows ZIP. The offline page keeps the hostname on your device. Select a profile and **Try for free**. [WordPress Playground](https://developer.wordpress.org/playground/handbook/web-instance/) downloads WordPress and adds WooCommerce for stores. Use sample data. Export before closing or reloading the tab. A new server installation starts empty. For a simple page with a title and text, try the [file manager](FILES.md#english).

### Publish on a domain

**Fresh server.** Choose **Use my server**. Review the [cloud guide](https://github.com/rfosete-ai/oceanohub-community/blob/v0.7.1/docs/cloud/en.md). Software is free. Domains, IPs, storage and transfer can incur charges. The private cloud profiles have no public address by default. This wizard needs public reachability and outbound access. An e2-micro is below the suggested memory for a store.

- Start with a clean, dedicated Ubuntu 24.04 VM and at least 3 GiB free plus room for content and backups. Restrict SSH to your access. Expose TCP 80 and 443 only for the website. Keep 3420, 8080 and 3306 private.
- Point the hostname’s **A** record to your public IPv4. Only publish **AAAA** if IPv6 also reaches the VM. Verify the address against your provider console. The DNS check accepts any public address and cannot establish ownership.
- Review the [installer](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/install.sh) and [checksums](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS). Verify the SSH host identity. Use your own user and key. In the server session run the generated command. It verifies the script and package, then installs the dashboard. Match the displayed IPs against the server, type `OK` and provide a WordPress admin email to install the additional packages. Cancelling at this point may leave the dashboard installed.
- Keep the SSH tunnel open from a second terminal on your computer. Change `ubuntu` if necessary. Open [WordPress in the dashboard](http://127.0.0.1:3420/#wordpress), retrieve the private key via `sudo cat /var/lib/oceanohub/admin.key` in the first session and continue at step 3 below.

**Existing Community panel.** On a dedicated 0.7.1 host with no other web stack or database, use the command on the **WordPress** tab. Append `--check` to the `guided.py` command to run preflight alone. If services or data are already present, keep them intact and review the [manual method](#commands) with an administrator.

On one dedicated Ubuntu 24.04 systemd host, keep your existing static site and use a different hostname for one new WordPress instance. The wizard cannot adopt an existing installation. **Website** uses an editable home page. **Blog** shows recent posts. **Store** adds WooCommerce in coming-soon mode without setting up payments. Start planning for about 1 GiB for a small site or blog and 2 GiB for a small shop. These are estimates. The 208 MiB measurement applies only to the 0.6.0 static server. Check available resources and provider limits before using a VM. Building, backups and plugins need additional RAM and disk. No VM provisioning or billing actions are built in.

### Dashboard setup and management

1. If you prepared the server with the starter, continue at step 3. For an existing Community installation, use the SSH tunnel and continue at step 2.
2. Open **WordPress** through the SSH tunnel. Enter the hostname only. Automatic language follows the panel when generating the setup command. A manual selection sets the WordPress language independently. Run setup once and refresh the tab.
3. Select a profile, install it and confirm with the Community key. Wait for **Paused**. On failure, check the service log, then retry the same profile. No business data should be in this new directory.
4. Verify HTTPS and select **Resume** to open the public site and WP Admin. Restrict access at the proxy first if a private staging area is needed. Read the initial credentials via SSH, change the password immediately and remove the initial file once the new login works. Keep the password separate from the panel key.
5. Manage content, themes, plugins, updates and site language in WP Admin. Set up mail delivery and review search indexing under **Settings → Reading**. Before opening a store, review shipping, stock, taxes, privacy, payment and a test order. Switch off WooCommerce coming-soon mode when ready.

**Verify** checks core and WooCommerce files against their published checksums and requires an active store plugin. In guided mode, a local TLS check verifies the certificate and host before launch. A failed login page check closes the gate again. Check public reachability separately. Retry missing language packs in WP Admin. **Pause** returns HTTP 503 across the WordPress host, including login, media and payment callbacks, while retaining data and keeping the static site independent. **Backup** creates a local archive. Review [recovery](#recovery) before updates.

<a id="commands"></a>
## Comandos / Commands

**Alternativa manual para administradores.** Pule esta seção se usou o guia automático. Quem baixou os binários da 0.7.1 pode seguir o [INSTALL.md](../INSTALL.md) e ir para a etapa 2. Preserve a configuração do domínio estático ao adicionar o bloco separado do WordPress.

**Manual alternative for administrators.** Skip this section after guided setup. For the 0.7.1 binaries, follow [INSTALL.md](../INSTALL.md#english) and go to step 2. Retain your static hostname configuration when adding the separate WordPress block.

### 1. Community · Linux x64 / ARM64

PT · No checkout de `v0.7.1` que você revisou, compile como usuário comum com Rust estável 1.88+ e Rustup. Para reproduzir a instalação, anote o commit e confira o SHA-256 do pacote antes de extrair. Use uma pasta nova e privada. Se compilou em outra máquina, transfira o arquivo para a VM e extraia lá.

EN · From a reviewed `v0.7.1` checkout, build as a regular user with stable Rust 1.88+ and Rustup. Record the commit and verify the package SHA-256 before extraction in a new private directory. If using another build host, transfer the archive and extract on the VM.

```sh
git rev-parse HEAD
case "$(uname -m)" in
  x86_64) ARCH=x64; TARGET=x86_64-unknown-linux-musl ;;
  aarch64) ARCH=arm64; TARGET=aarch64-unknown-linux-musl ;;
  *) exit 1 ;;
esac
OUT="$(mktemp -d)"
rustup target add "$TARGET" &&
cargo build --locked --release --target "$TARGET" &&
python3 -B deploy/prepare.py --arch "$ARCH" \
  --binary "target/$TARGET/release/oceanohub" --output "$OUT"
printf '%s\n' "$OUT"
sha256sum "$OUT"/oceanohub-community-*-linux-"$ARCH".tar.gz
```

PT · A partir daqui, execute os passos de servidor na VM. O pacote de uma compilação própria mantém o número da versão base. Identifique-o pelo commit e pelo hash. No exemplo, o arquivo está em `$OUT`. O instalador inicia o serviço e pode reiniciar o painel em uma atualização.

EN · Run server steps on the VM. The locally built package keeps the base version number. Identify it by commit and hash. The example assumes the archive is in `$OUT`. The installer starts the service and may restart the panel during an upgrade.

```sh
tar -xzf "$OUT"/oceanohub-community-*-linux-"$ARCH".tar.gz -C "$OUT" &&
cd "$OUT/oceanohub-community" &&
sudo python3 -B deploy/install.py --bundled --check &&
sudo python3 -B deploy/install.py --bundled &&
python3 -B deploy/check.py
curl -fsS http://127.0.0.1:3420/wordpress
```

PT · Antes de associar um site, a última linha deve retornar `null`. Um 404 indica que o painel em execução não oferece o módulo. Para abrir o painel, rode o túnel no seu computador com seu usuário e host. Acesse http://127.0.0.1:3420/#wordpress e mantenha a sessão aberta.

EN · Before attaching a site, the last request should return `null`. A 404 means the running panel lacks this module. Start the tunnel on your computer with your SSH user and host. Open http://127.0.0.1:3420/#wordpress and leave the tunnel open.

```sh
ssh -N -L 127.0.0.1:3420:127.0.0.1:3420 user@server
```

### 2. Ubuntu 24.04 · Caddy 2, MariaDB, PHP-FPM, WP-CLI

PT · Confira as versões e o espaço disponível. Os comandos de pacotes são para uma máquina dedicada e podem iniciar os serviços. Se já gerencia o host, revise a configuração existente antes de qualquer mudança. Confira as versões publicadas de [WordPress](https://wordpress.org/about/requirements/) e [WooCommerce](https://woocommerce.com/document/server-requirements/).

EN · Check versions and available space. The package commands target a dedicated machine and can start services. Review any existing configuration before making changes. Check the linked WordPress and WooCommerce requirements.

```sh
free -h
df -h /var/lib
sudo apt-get update
sudo apt-get install caddy mariadb-server mariadb-client ca-certificates curl unzip \
  php-cli php-fpm php-mysql php-curl php-mbstring php-xml php-gd php-zip php-intl php-opcache
```

PT · Use o [WP-CLI oficial](https://wp-cli.org/#installing). Exemplo fixado em [3.0.1](https://github.com/wp-cli/wp-cli/releases/tag/v3.0.1). Confira o hash com o publicador. Não substitua outra instalação sem revisá-la. O executável precisa estar em `/usr/local/bin/wp`.

EN · Use official WP-CLI. This example pins 3.0.1. Confirm the hash with the publisher. Review any existing installation before changing it. The required path is `/usr/local/bin/wp`.

```sh
(
  set -eu
  test ! -e /usr/local/bin/wp
  work="$(mktemp -d)"
  cd "$work"
  curl --proto '=https' --proto-redir '=https' -fsSL \
    https://github.com/wp-cli/wp-cli/releases/download/v3.0.1/wp-cli-3.0.1.phar -o wp.phar
  printf '%s  wp.phar\n' 9fa301a5a49818abc77f5a0c70656978487cefc53150c1abc3ac2562d733a161 | sha256sum -c -
  php wp.phar --info
  sudo install -o root -g root -m 0755 wp.phar /usr/local/bin/wp
)
```

### 3. Preparo único / One-time preparation

PT · Na pasta extraída do pacote, use o domínio real. A validação recusa contas, banco, pastas ou serviços específicos do módulo já existentes. `--check` não cria contas. O último comando pede o e-mail do administrador, cria a configuração e uma senha aleatória, registra as unidades, recarrega o PHP-FPM e reinicia o Community. Ele não edita o Caddyfile ativo. Para inglês, remova `--locale pt_BR`. A disponibilidade dos pacotes de tradução depende da versão.

EN · From the extracted package, set the real hostname. Checks reject conflicting users, databases, folders or integration files. `--check` creates no accounts. The final command asks for the administrator email, writes configuration and a random password, registers the units, reloads PHP-FPM and restarts Community. It leaves the active Caddyfile alone. Omit `--locale pt_BR` for English. Language pack availability depends on the upstream version.

```sh
printf 'WordPress host (FQDN) > '
IFS= read -r HOST
python3 -I deploy/wordpress/setup.py "$HOST" --print-caddy
sudo python3 -I deploy/wordpress/setup.py "$HOST" --check &&
sudo python3 -I deploy/wordpress/setup.py "$HOST" --locale pt_BR
```

PT · Antes de instalar pelo painel, aponte apenas o novo host para a máquina. Confira A e AAAA. Permita HTTP e HTTPS públicos e limite o SSH aos administradores. Adicione o bloco gerado uma única vez no nível superior do arquivo ativo. Preserve todos os outros hosts. Uma opção é incluir a linha abaixo em `/etc/caddy/Caddyfile` com `sudoedit`.

EN · Before installing from the panel, point only the new hostname to the machine. Check A and AAAA records. Allow public HTTP and HTTPS and restrict SSH to administrators. Add the generated block once at the top level of the active configuration. Preserve all existing hosts. One option is to add this line to `/etc/caddy/Caddyfile` with `sudoedit`.

```caddyfile
import /etc/oceanohub-wp/Caddyfile
```

```sh
sudo caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile &&
sudo systemctl reload caddy
curl -I "https://$HOST/"
```

PT · Um certificado válido e HTTP 503 com `Retry-After: 300` são esperados até você selecionar **Retomar**. Se falhar, confira DNS, permissões e o [FastCGI do Caddy](https://caddyserver.com/docs/caddyfile/directives/php_fastcgi). Nunca encaminhe o host WordPress para 3420 ou 8080.

EN · Expect a trusted certificate and HTTP 503 with `Retry-After: 300` until you choose **Resume**. If this fails, check DNS, permissions and Caddy FastCGI. Never point this host at ports 3420 or 8080.

### 4. Acesso privado / Private access

PT · Use em terminal privado. A primeira linha mostra a chave de confirmação do Community. A segunda mostra o acesso inicial do WordPress. São segredos separados. A senha do WordPress é necessária apenas após a instalação. Mantenha-a fora de relatórios e capturas de tela.

EN · Use a private session. The first command reveals the Community confirmation key. The second shows the initial WordPress login. These are separate secrets. WordPress credentials are needed only after installation. Keep both out of logs and screenshots.

```sh
sudo cat /var/lib/oceanohub/admin.key
sudo cat /etc/oceanohub-wp/first-login
```

<a id="recovery"></a>
## Backup e recuperação / Backup and recovery

PT · Para uma cópia consistente, pare as alterações, inclusive pedidos, integrações e trabalhos agendados. **Pausar** fecha o acesso HTTP. O serviço mantém os arquivos locais em `/var/lib/oceanohub-wp/private/backups/<timestamp>.tar.gz` e rejeita uma quarta cópia. Reserve espaço para o dump e para o arquivo final. A verificação de 512 MiB livres é apenas um piso. Copie os arquivos para um local privado fora da VM, confira os hashes e valide a restauração antes de retirar uma cópia antiga.

O arquivo inclui `wordpress.sql` e `wp-content`, que podem conter informações pessoais e segredos de plugins. Guarde separadamente o domínio, as versões, `/var/lib/oceanohub-wp/data/wp-config.php` e a configuração do servidor em local protegido. O arquivo exclui o núcleo e o arquivo de configuração. A restauração das versões estáticas no Community não altera o WordPress.

Para testar a recuperação, use uma pasta privada e um banco novo e vazio. Inspecione o arquivo antes de extrair. Instale a mesma versão do núcleo a partir da fonte oficial, confira os checksums, restaure `wp-content` e importe `wordpress.sql` no banco de teste. Aponte a configuração de teste apenas para esse banco, mantendo o prefixo `ohwp_`. Isole e-mails, pagamentos, tarefas e chamadas externas. Confira páginas, mídia, acesso e, para loja, produtos e pedidos. A troca de domínio exige cuidado com dados serializados. Não execute substituição textual no SQL.

EN · For a consistent copy, stop writes including orders, integrations and scheduled tasks. **Pause** closes HTTP access. The service keeps up to three local archives under `/var/lib/oceanohub-wp/private/backups/<timestamp>.tar.gz`. Allow space for both the dump and the final archive. The 512 MiB free-space test is only a floor. Transfer copies privately off the VM, compare hashes and verify restoration before retiring older copies.

Archives contain `wordpress.sql` and `wp-content`, potentially including personal data and plugin secrets. Secure the hostname, versions, `/var/lib/oceanohub-wp/data/wp-config.php` and server configuration separately. Archives exclude core and the configuration file. Static site rollback is independent.

Restore only into a private scratch folder and a new empty database first. Inspect the archive before extracting. Install the matching official core, verify its checksums, restore `wp-content` and import `wordpress.sql` into the test database. Configure only the test database with prefix `ohwp_`. Isolate email, payments, jobs and external calls. Check pages, media, sign-in and, for a store, products and orders. Do not use text substitution on SQL to switch domains with serialized data.

## Diagnóstico / Troubleshooting

- **HTTPS** · Confira DNS, relógio da máquina, portas 80 e 443 e [certificados do Caddy](https://caddyserver.com/docs/automatic-https). Use **Verificar** antes de tentar **Retomar**. A configuração manual exige sua própria validação. Mantenha as verificações de certificado ativas.
- **HTTPS** · Check DNS, machine time, ports 80 and 443 and the linked Caddy instructions. Select **Verify** before trying **Resume**. Validate manual configurations separately. Keep certificate checks enabled.
- **Parou antes de terminar?** Se o painel abrir, continue pela aba WordPress. Se encontrar Caddy, banco ou contas já criados, preserve os arquivos e investigue o registro antes de tentar de novo.
- **Stopped midway?** If the panel opens, use the WordPress tab. Keep any existing database, Caddy files and accounts intact and inspect the logs before retrying.

```sh
sudo systemctl status oceanohub.service oceanohub-wp.path
sudo journalctl -u oceanohub-wp.service -n 30 --no-pager
curl -fsS http://127.0.0.1:3420/wordpress
sudo ls -lh /var/lib/oceanohub-wp/private/backups/
```

- PT · A unidade de trabalhos termina após cada operação. A unidade `.path` permanece escutando. Se o painel mostrar **Processando** por muito tempo, verifique o log e a conectividade HTTPS com WordPress.org. Não apague pedidos na fila enquanto a unidade estiver em execução. Se o preparo administrativo falhar parcialmente, inspecione as pastas, as contas e o banco antes de tentar uma recuperação. O assistente recusa sobrescrita.
- EN · The job unit exits after each task. The `.path` unit keeps watching. If the panel stays busy, check the log and HTTPS connectivity to WordPress.org. Leave queued requests alone while a job is running. Inspect existing files, accounts and schema after any partial provisioning failure. Setup refuses to overwrite them.

[Instalação do núcleo / Core installation](https://developer.wordpress.org/cli/commands/core/install/) · [Checksums](https://developer.wordpress.org/cli/commands/core/verify-checksums/) · [Idiomas / Languages](https://developer.wordpress.org/cli/commands/language/core/install/) · [MariaDB unix_socket](https://mariadb.com/docs/server/reference/plugins/authentication-plugins/authentication-plugin-unix-socket)
