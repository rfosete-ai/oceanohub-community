# Segurança

A edição Lite 0.5 é experimental e pressupõe um único operador confiável em uma máquina dedicada. Mantenha as portas 3420 e 8080 em loopback. Use um túnel SSH para administrar o painel e encaminhe apenas o site pelo proxy HTTPS. O histórico e as métricas são legíveis localmente. Alterações pelo painel exigem a chave.

## Proteja os dados

- Mantenha `admin.key`, manifestos, configurações, pacotes e registros fora das pastas públicas. Revise o conteúdo dos arquivos aceitos, inclusive JSON e JavaScript.
- Para trocar a chave, pare o serviço, mova a chave antiga para um local privado, execute `oceanohub key` com a mesma conta e diretório de dados e reinicie. Na instalação Ubuntu use a conta `oceano`, o executável `/opt/oceanohub/oceanohub` e `OCEANO_HOME=/var/lib/oceanohub`.
- Obtenha o código de uma fonte confiável antes de executar o instalador como administrador. Confira o SHA-256 do pacote por um canal confiável antes de extraí-lo.

- Para atualizar, use o pacote da sua arquitetura, preserve os dados e confira `oceanohub check`. A verificação detecta divergências entre o conteúdo e os manifestos. Um invasor com acesso de escrita aos dois pode modificar ambos. Proteja a conta do sistema e o diretório de dados.
- O binário carrega o painel e os catálogos de idioma. Faça uma nova compilação após modificar essas fontes. Em uma VM, só o site na porta 8080 deve ser encaminhado pelo proxy.

## Relate uma falha

Relate falhas em privado pelo recurso Report a vulnerability na aba Security do repositório, quando habilitado. Se estiver indisponível, solicite um canal privado sem divulgar a falha. Inclua versão, sistema e reprodução mínima com dados fictícios.

Please report security issues privately via **Security → Report a vulnerability** when available. If the option is missing, ask for a private contact without disclosing details. Include the version, operating system and reproduction steps using sample data.
