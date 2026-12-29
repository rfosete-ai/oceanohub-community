# Arquivos e mídia · Files and media

[Português](#portugues) · [English](#english) · [WordPress](WORDPRESS.md) · [OceanoHub](https://oceanohub.com/)

<a id="portugues"></a>
## Português

**Quero publicar uma foto, um produto ou um artigo.** Em **Arquivos** abra a biblioteca de mídia do WordPress com o site ativo. Faça login no domínio da sua instalação. Você também pode usar **WordPress → WP Admin**, depois **Páginas**, **Posts** ou **Produtos**. Adicione textos e imagens pelos editores. Uma loja em preparação continua separada do acesso ao painel. Mantenha as imagens otimizadas. Guarde cópias dos originais.

**Quero uma página simples.** Abra **Arquivos → Pasta pública → Abrir arquivos**. Informe a chave privada do painel. No site de exemplo, escolha **+ Site**, digite o nome e uma apresentação. Confira os nomes e clique em **Publicar**. Confirme com a chave. A opção **Editar Site** volta a abrir o formulário em páginas criadas por ele. Páginas personalizadas preservam seu código.

### Trabalhar com arquivos do site estático

- **Adicionar arquivos** aceita uma ou várias imagens, fontes ou arquivos de texto. Para atualizar uma imagem use outro nome e ajuste a referência. Uma pasta nova só entra na publicação se tiver arquivos.
- **Renomear ou mover** aceita caminhos relativos à pasta pública, como `imagens/marca.webp`. Use barras normais. Confira os links depois de mudar o nome. Preserve `index.html` na raiz.
- **Editar** abre texto UTF-8. **Baixar** copia o arquivo para seu dispositivo. O gerenciador nunca executa o conteúdo no painel. Quem visitar o site publicado pode receber e executar o JavaScript da página. Use só conteúdo público de confiança.
- Até 1.000 arquivos e 8 MiB por publicação. Tipos permitidos em minúsculas são `html css js json txt svg png jpg jpeg webp ico woff2`. Não envie credenciais, cópias do banco, configurações ou dados de clientes.
- O rascunho fica apenas na aba atual. Antes de recarregar ou fechar, publique ou baixe as alterações. Se outra pessoa publicar antes, baixe suas edições, reabra a pasta e reaplique somente o necessário.
- **Publicações → Ativar** restaura uma das versões guardadas. Ao atingir 24 versões, faça cópias do que precisa e apague somente uma versão inativa que já possa perder. O histórico de publicações cobre o site estático. O WordPress tem seu próprio backup de arquivos e banco.

### SFTP opcional

Use apenas quando precisar transferir arquivos para a **sua pasta pessoal** na máquina. A transferência por si só não publica nada.

1. Consulte no provedor o endereço da máquina, seu usuário SSH e a impressão digital da chave do servidor por um canal confiável. Em imagens Ubuntu o usuário costuma ser `ubuntu`. Confirme no console. Restrinja o acesso SSH à sua origem ou ao túnel privado que já usa.
2. Em um cliente SFTP, selecione **SFTP**. Informe o endereço, porta SSH (normalmente 22), usuário e sua chave SSH local. Compare a impressão digital no primeiro acesso. Se for diferente, interrompa e confirme a mudança no console.
3. Abra a pasta pessoal (por exemplo `/home/ubuntu/`). Arraste uma cópia dos arquivos. Para publicar, use o painel. Na linha de comando, quem já usa o alias SSH `minha-vm` pode executar `sftp minha-vm`, conferir `pwd`, usar `put foto.webp` e sair com `bye`.

A instalação não abre FTP na porta 21, não altera o SSH e não cria usuários para transferência. Não use root, permissões 777 ou a pasta de trabalho do serviço. Não cole a chave em chats ou no painel. A autenticação SFTP é independente da chave do painel e da senha do WordPress.

<a id="english"></a>
## English

For a photo, article or product, open **Files → Media library** on a running WordPress site. Sign in on the WordPress domain. Edit pages, posts and products in WP Admin. Keep originals outside the server. The static file manager is separate from WordPress, its database and its backups.

For a simple page, open **Files → Public folder → Open files** with the dashboard key. Starting from the sample, choose **+ Website**, enter a name and description and confirm. Publish when ready and authorize with the key. The same form can edit pages it generated. Custom home pages keep their source editor.

Add public files, download a copy, edit UTF-8 text, move or rename with a relative path such as `images/logo.webp`, or remove items. Add a file to a new folder to publish it. Keep `index.html` at the root. Use a new name for a replacement image and update references. The 1,000-file, 8 MiB limit covers the entire site. Upload only trusted public content. Visitors can run code you publish. Never upload secrets, personal records or database dumps.

Drafts live in the current tab. Before reloading or closing, download edits or publish. If a new version went live first, download your edits and start from the latest files. Restore a previous version in **Releases**. At 24 releases, retain an external copy and remove only an inactive release you can afford to lose.

### Optional SFTP

1. Find your SSH host, username, port and host key fingerprint through a trusted provider console. Limit SSH access to your own address or existing private tunnel.
2. Choose SFTP in your client. Use the same host, SSH port (usually 22), user and private key that you use for SSH. Check the server fingerprint before connecting. Stop if it differs.
3. Transfer to your home folder, for example `/home/ubuntu/`. With an existing SSH alias you can also type `sftp my-vm`, check `pwd`, run `put photo.webp` and exit with `bye`. Publish separately through the panel.

No FTP port or new SSH account is needed. Keep the private key on your device. Avoid root logins, 777 permissions and changes to service directories. SFTP, WordPress and the private dashboard have separate credentials.

[OpenSSH · SFTP](https://man.openbsd.org/sftp) · [Ubuntu OpenSSH](https://ubuntu.com/server/docs/how-to/security/openssh-server/) · [WordPress hardening](https://developer.wordpress.org/advanced-administration/security/hardening/)
