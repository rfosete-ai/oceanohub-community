# OceanoHub Community

**Single-host static site publishing for small cloud VMs.** Deploy a directory, inspect releases on a private dashboard and roll back from the terminal. MIT licensed. No runtime npm dependencies.

**0.1.0 · experimental** · [Guia de nuvem](docs/NUVEM.md) · [Arquitetura](docs/ARQUITETURA.md) · [Contribuir](CONTRIBUTING.md)

## Experimente em três comandos

Use Node.js 22.17+ ou 24 LTS, na raiz do projeto. Não precisa de npm install, Docker, banco de dados ou conta em nuvem.

```sh
node --test
node hub.mjs publish v1 example
node hub.mjs serve
```

Abra o [site](http://127.0.0.1:8080) e o [painel privado](http://127.0.0.1:3420). Em outro terminal, na mesma pasta, altere o texto de example/index.html e execute:

```sh
node hub.mjs publish v2 example
node hub.mjs list
node hub.mjs activate v1
```

Atualize o navegador após cada publicação. Para excluir definitivamente uma versão inativa, use `node hub.mjs remove v2`. O comando não aceita a versão ativa.

## Escopo da edição

Um site estático por processo, até 24 versões, 1.000 arquivos e 8 MiB por versão. É uma edição independente adaptada dos módulos de arquivos e publicação do Agent Node do OceanoHub. Não inclui o Master Rust, orquestração de máquinas, terminal remoto, faturamento, agentes, login público ou gateway de IA. Não há ativação nem assinatura. Os limites estão no código e podem ser modificados conforme a licença MIT.

Use somente uma pasta de saída revisada, com index.html. Formatos aceitos: html, css, js, json, png, jpg, jpeg, svg, webp, ico, woff2 e txt. Todo arquivo aceito nessa pasta pode se tornar público. Não inclua dados de clientes, tokens, configurações privadas ou código de servidor. Recursos de terceiros e scripts inline são bloqueados pela política de conteúdo padrão.

## Atualizar sem apagar o site

Os dados ficam em `.oceano` ou no caminho absoluto indicado em `OCEANO_HOME`. Use o mesmo caminho e usuário para publicar e servir. Antes da atualização, interrompa novas publicações e copie o diretório **inteiro** para um local privado. Troque apenas o código, execute os testes, reinicie o serviço e confira a versão ativa. O histórico local não substitui uma cópia independente.

[Segurança](SECURITY.md) · [Licença](LICENSE) · [Histórico](CHANGELOG.md)
