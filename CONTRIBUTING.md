## English

Read the [community standards](CODE_OF_CONDUCT.md) and [roadmap](ROADMAP.md). Open a focused pull request against main. Explain the problem, list tests and include before/after images for UI changes. Run cargo test --locked and node --test after building the server. Keep all 41 catalogs in sync across 40 languages. Report security issues following SECURITY.md.

# Como contribuir

A edição Community é o projeto Lite, gratuito e independente do [OceanoHub](https://oceanohub.com/). O código da edição completa permanece privado. Para contribuir, crie um fork, trabalhe em uma branch e envie um [pull request](https://github.com/rfosete-ai/oceanohub-community/compare). Você pode começar por uma tradução, teste, melhoria do painel ou correção em Rust.

O primeiro passo é reproduzir o comportamento com a pasta `example` ou outra pasta sem dados privados. Relatos e contribuições em português ou inglês são bem-vindos.

## Antes de alterar o código

- Leia a [arquitetura](docs/ARQUITETURA.md) e os limites da edição Community.
- Para uma falha comum, descreva os passos, resultado esperado e observado, versão do OceanoHub, arquitetura e sistema. Para falhas de segurança, use o [canal privado](SECURITY.md).
- Prefira uma alteração pequena por pull request. Se o formato em disco mudar, explique como migrar e como voltar à versão anterior.

## Verifique a mudança

Com Rust estável 1.88+, Node.js 22.17+ ou 24 para os testes de navegador e Python 3.10+ para o instalador, execute na raiz do repositório.

```sh
cargo fmt --all -- --check
cargo clippy --locked --all-targets -- -D warnings
cargo test --locked
cargo build --locked
node --test
python3 tools/test_deploy.py
```

Veja a [matriz de testes](docs/TESTES.md) para conferir o navegador, o instalador e o HTTPS. Use uma VM descartável para testes com systemd. Não execute o instalador no servidor de produção para validar uma contribuição.

Inclua um teste de regressão para a falha corrigida. Ao alterar a interface, confira telas pequenas e teclado. Revise as imagens antes do envio e exclua chaves, logs, arquivos de instalação, diretórios de dados e informações de clientes.

## Traduções do painel e do planejador

Use `locales/en.json` como referência das chaves. Ao incluir um idioma, registre o código e o nome nativo em `src/language.mjs` e confira os aliases em `src/panel.rs`. O `build.rs` inclui os catálogos ao compilar. Confira a direção da escrita, a detecção das variantes regionais e o caminho do guia. Mantenha as unidades, os nomes dos programas, os endereços e os limites técnicos.

Edite o modelo `tools/planejador.template.html` para mudar a estrutura do planejador. Sempre que alterar o modelo, o módulo de idioma ou os catálogos, execute `node tools/build-planner.mjs` e `node tools/build-start.mjs` e inclua os HTMLs gerados. O segundo comando também acompanha mudanças no modelo de início, nos módulos `domain.mjs` e `start.mjs` e no instalador. Rode `cargo build --locked`, `node --test` e os [testes de navegador](docs/TESTES.md#navegador). Se o número de idiomas mudar, atualize a contagem na documentação e nos testes.

## Traduções dos guias de nuvem

Encontre seu idioma no [índice de guias](docs/cloud/README.md). Para propor outro, use o [guia em inglês](docs/cloud/en.md) como modelo e o [guia em português](docs/NUVEM.md) como referência técnica. Preserve os nomes das opções do console, os comandos e o texto original dos botões na primeira coluna. Use na segunda coluna os mesmos rótulos do catálogo. Inclua a tradução no índice e verifique os links com `node --test tools/guides.test.mjs`. Se um provedor mudar a franquia, atualize também o planejador e cite a documentação oficial.

### Contribute to the Lite edition

Fork this project, branch from `main` and open a pull request. The free Community edition is published under MIT. The full OceanoHub source stays private. Run the checks above and include reproduction steps or sample screenshots. Keep private keys and customer data out of the repository.

### Help translate the dashboard, planner and guides

Compare the keys with `locales/en.json` and check the translated buttons in the corresponding guide. After changing any catalog, run `node tools/build-planner.mjs`, `node tools/build-start.mjs`, `cargo build --locked` and `node --test`. Include both generated HTML files in the same change. Regenerate the starter after modifying its template, the domain or start module or the installer.

Pick your language in the [cloud guide index](docs/cloud/README.md). For a new language, copy [the English guide](docs/cloud/en.md), keep shell commands and dashboard labels intact, then link it from the index. Check the examples with `node --test tools/guides.test.mjs`. Corrections from native speakers are welcome. You can review the documentation without creating a cloud account.

## Ideias para começar

- Testar a navegação por teclado e descrever qual controle precisou de mouse.
- Verificar a instalação em uma VM pequena e registrar recursos, versão do sistema e passos para reprodução.
- Melhorar um trecho de documentação usando os passos que você executou.

O mantenedor revisa alterações e registra as mudanças aprovadas em [CHANGELOG.md](CHANGELOG.md). As contribuições seguem a [licença MIT](LICENSE).
