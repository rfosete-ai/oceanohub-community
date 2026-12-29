# Segurança

A edição Lite é experimental e pressupõe um único operador confiável em uma máquina dedicada. Mantenha as portas 3420 e 8080 em loopback. Use um túnel SSH para administrar o painel e encaminhe apenas o site pelo proxy HTTPS. O histórico e as métricas são legíveis localmente. Alterações pelo painel exigem a chave.

## Proteja os dados

- Mantenha `admin.key`, manifestos, configurações, pacotes e registros fora das pastas públicas. Revise o conteúdo dos arquivos aceitos, inclusive JSON e JavaScript.
- Para trocar a chave, pare o serviço, mova a chave antiga para um local privado, execute `oceanohub key` com a mesma conta e diretório de dados e reinicie. Na instalação Ubuntu use a conta `oceano`, o executável `/opt/oceanohub/oceanohub` e `OCEANO_HOME=/var/lib/oceanohub`.
- Obtenha o código de uma fonte confiável antes de executar o instalador como administrador. Confira o SHA-256 do pacote por um canal confiável antes de extraí-lo.

- Para atualizar, use o pacote da sua arquitetura, preserve os dados e confira `oceanohub check`. A verificação detecta divergências entre o conteúdo e os manifestos. Um invasor com acesso de escrita aos dois pode modificar ambos. Proteja a conta do sistema e o diretório de dados.
- O binário carrega o painel e os catálogos de idioma. Faça uma nova compilação após modificar essas fontes. Encaminhe o domínio estático à porta 8080. Reserve outro domínio e um socket PHP-FPM para o WordPress.

## Arquivos, SSH e guia de instalação

- O [gerenciador de arquivos](docs/FILES.md) trabalha só com a versão pública do site estático. A leitura em `/files` e a publicação em `/change` exigem a chave no cabeçalho, origem local exata e JSON. Guarde uma cópia independente dos arquivos originais. Em caso de conflito, salve o rascunho e abra a versão atual antes de publicar novamente.
- Use SFTP com chave SSH e verifique a identidade do servidor. Restrinja o acesso à sua rede sempre que possível. Mantenha os arquivos na pasta do seu usuário. A interface não abre um servidor FTP. A mídia de WordPress usa a biblioteca do próprio WordPress.
- O guia HTML não recebe chaves ou senhas e monta os comandos no seu navegador. Abra apenas o arquivo obtido de uma fonte confiável. Verifique o [manifesto da versão](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS) antes de usar o instalador. A demonstração do Playground abre um site externo. Use exemplos fictícios.

## WordPress opcional

- Use o [guia de preparo](docs/WORDPRESS.md) numa VM dedicada. Revise os scripts antes de usar sudo. O painel não recebe privilégios administrativos no sistema. Nunca encaminhe o painel, o serviço de banco ou o diretório da fila à internet.
- O assistente `guided.py` requer uma VM nova com Ubuntu 24.04. Aceite somente depois de conferir o endereço resolvido, a permissão sobre o domínio e os custos. Uma resolução DNS pública não comprova a posse do host. No modo guiado, o worker confere a cadeia do certificado, o domínio e a resposta do serviço local antes de liberar o acesso. Verifique a acessibilidade pública separadamente.
- Preserve cópias próprias antes de alterar o servidor. Se o preparo parar, consulte o diagnóstico do [guia de WordPress](docs/WORDPRESS.md). Uma falha pode deixar pacotes ou contas instalados. O instalador recusa substituir configurações desconhecidas.
- Use senhas diferentes para o WordPress e para o painel. A senha inicial fica em `/etc/oceanohub-wp/first-login`, acessível ao administrador do sistema. Troque a senha, confirme o novo acesso e retire esse arquivo. Ele não é atualizado automaticamente.
- O PHP-FPM e o serviço de trabalhos compartilham o usuário do site. Instale somente temas e extensões confiáveis. Uma extensão com acesso ao PHP pode alterar o conteúdo, os dados, o marcador de pausa e os backups locais. Mantenha cópias protegidas fora da VM e teste a recuperação. Não use esta configuração para hospedar clientes independentes.
- Mantenha WordPress, plugins, PHP, banco, Caddy e WP-CLI atualizados. **Verificar** não faz uma auditoria de todos os plugins e temas. A pausa bloqueia o tráfego HTTP do host, inclusive integrações e retornos de pagamento. Não substitui o isolamento da máquina.

## Relate uma falha

Relate falhas em privado pelo recurso Report a vulnerability na aba Security do repositório, quando habilitado. Se estiver indisponível, solicite um canal privado sem divulgar a falha. Inclua versão, sistema e reprodução mínima com dados fictícios.

Please report security issues privately via **Security → Report a vulnerability** when available. If the option is missing, ask for a private contact without disclosing details. Include the version, operating system and reproduction steps using sample data.
