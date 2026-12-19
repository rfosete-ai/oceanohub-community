# OceanoHub Community

Publique um site estático em uma VM pequena. Acompanhe CPU, memória e disco, envie uma pasta pelo navegador e volte a uma versão anterior em poucos cliques.

**0.2.0 · experimental · MIT** · [English](README.en.md) · [Oracle e Google Cloud](docs/NUVEM.md) · [Arquitetura](docs/ARQUITETURA.md) · [Contribuir](CONTRIBUTING.md)

![Painel com recursos da máquina e histórico de versões](docs/painel.png)

## Experimente no seu computador

Use Node.js 22.17+ ou 24 na pasta do projeto. A aplicação não exige pacotes npm, Docker ou banco de dados.

```sh
node --test
node hub.mjs key
node hub.mjs publish inicio example
node hub.mjs serve
```

Abra o [painel](http://127.0.0.1:3420) e clique em **Abrir site**. Para testar, edite o HTML em example e clique em **Nova publicação**. Escolha essa pasta, use um nome novo e informe a chave do arquivo .oceano/admin.key. Para voltar, clique em **Ativar** na linha anterior. Na próxima inicialização rode somente o comando serve.

## Instalar na nuvem

Em uma VM Ubuntu 24.04 com systemd, na pasta extraída, execute **sudo python3 deploy/install.py**. O instalador reconhece ARM64 e x64, verifica o pacote do Node 24 e configura o serviço. O painel abre pelo túnel SSH. O [guia de instalação](docs/NUVEM.md) inclui comandos para transferir os arquivos e usar uma VM sem saída para a internet.

## Terminal

```sh
node hub.mjs publish v2 example
node hub.mjs list
node hub.mjs activate inicio
```

Atualize o navegador após cada publicação. Para excluir definitivamente uma versão inativa, use `node hub.mjs remove v2`. O comando não aceita a versão ativa.

## Escopo da edição

Um site estático por processo, até 24 versões, 1.000 arquivos e 8 MiB por versão. É uma edição independente adaptada dos módulos de arquivos e publicação do Agent Node do OceanoHub. Não inclui o Master Rust, orquestração de máquinas, terminal remoto, faturamento, agentes, login público ou gateway de IA. Não há ativação nem assinatura. Os limites estão no código e podem ser modificados conforme a licença MIT.

Use somente uma pasta de saída revisada, com index.html. Formatos aceitos: html, css, js, json, png, jpg, jpeg, svg, webp, ico, woff2 e txt. Todo arquivo aceito nessa pasta pode se tornar público. Não inclua dados de clientes, tokens, configurações privadas ou código de servidor. Recursos de terceiros e scripts inline são bloqueados pela política de conteúdo padrão.

## Atualizar sem apagar o site

Os dados ficam em `.oceano` ou no caminho absoluto indicado em `OCEANO_HOME`. Use o mesmo caminho e usuário para publicar e servir. Antes da atualização, interrompa novas publicações e copie o diretório **inteiro** para um local privado. Troque apenas o código, execute os testes, reinicie o serviço e confira a versão ativa. O histórico local não substitui uma cópia independente.

[Segurança](SECURITY.md) · [Licença](LICENSE) · [Histórico](CHANGELOG.md)
