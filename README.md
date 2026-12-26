# OceanoHub Community

Publique uma pasta de HTML, CSS e JavaScript em uma VM pequena. O painel mostra a versão ativa, o histórico, a memória, o processador e o disco. Se uma mudança der errado, escolha uma publicação anterior e clique em **Ativar**.

**0.3.0 · prévia experimental · MIT** · [English](README.en.md) · [Galeria do painel](docs/GALERIA.md) · [Guia de nuvem](docs/NUVEM.md) · [Arquitetura](docs/ARQUITETURA.md) · [Testes](docs/TESTES.md)

![Painel de controle com recursos do servidor e histórico de publicações](docs/painel.png)

*Demonstração com indicadores ilustrativos.* [Publicar uma pasta](docs/publicar.png) · [Restaurar uma versão](docs/restaurar.png) · [Configurar HTTPS](docs/caddy.png) · [Ver no celular](docs/celular.png)

## Experimente em um comando

Baixe o [código-fonte em ZIP](https://github.com/rfosete-ai/oceanohub-community/archive/refs/heads/main.zip), extraia e abra o terminal na pasta que contém `hub.mjs`. Com [Node.js](https://nodejs.org/) 22.17+ ou 24, execute o comando abaixo. Não é preciso instalar pacotes npm, Docker ou banco de dados.

```sh
node hub.mjs demo
```

1. Abra o [painel](http://127.0.0.1:3420) e clique em **Abrir site**.
2. Edite uma cópia de `example/index.html`. Clique em **Nova publicação** e escolha a pasta que contém o arquivo. Dê à versão um nome como `meu-site-v2`.
3. Abra o arquivo privado `.oceano-demo/admin.key` em um editor local, copie a chave e confirme a publicação. Não a compartilhe.
4. Para voltar, clique em **Ativar** na linha de `inicio`. O site muda imediatamente. Atualize a página para vê-lo.

Para encerrar, use Ctrl+C. Execute o mesmo comando na mesma pasta para retomar a demonstração com a chave e o histórico intactos. A demonstração usa `.oceano-demo`, independentemente de `OCEANO_HOME`.

## Domínio e HTTPS

No painel, escolha **Domínio e HTTPS → Teste local**. Com Python 3.10+ e [Caddy 2](https://caddyserver.com/docs/install) disponíveis, execute em outro terminal na pasta do projeto.

```sh
python3 deploy/local_https.py
```

O teste cria um certificado temporário para localhost, confere o redirecionamento e compara a página HTTPS com a original. Ao terminar, fecha o proxy e remove os arquivos temporários. A confiança do sistema permanece inalterada. No Windows, use `py` no lugar de `python3` se necessário.

**Domínio próprio** gera um bloco Caddyfile para copiar. A configuração do servidor e do DNS é uma etapa separada.

## Instale em uma VM Ubuntu

| Ambiente | Como começar |
| --- | --- |
| Ubuntu 24.04 com systemd e internet | Na raiz da cópia confiável, execute `sudo python3 deploy/install.py` |
| Oracle Ampere A1 sem internet | No computador conectado, execute `python3 deploy/prepare.py --arch arm64` |
| Google Compute Engine e2-micro sem internet | No computador conectado, execute `python3 deploy/prepare.py --arch x64` |

O [guia de nuvem](docs/NUVEM.md) explica como transferir o pacote, instalar pelo SSH, acessar o painel e atualizar o serviço. O uso do software é gratuito. O custo de infraestrutura depende das franquias, do uso e da rede. **Não exponha as portas 3420 e 8080 à internet.**

## Use a CLI com seus próprios dados

Encerre a demonstração para liberar as portas. Em uma pasta nova, a CLI normal cria `.oceano`. Para separar os dados da aplicação, defina `OCEANO_HOME` com um caminho absoluto privado e use a mesma conta em todos os comandos.

```sh
node hub.mjs key
node hub.mjs publish inicio example
node hub.mjs serve
```

Gere a chave uma vez. Nos próximos inícios use apenas `serve`. Em outro terminal com o mesmo diretório e ambiente, execute `node hub.mjs list` para ver o histórico, `node hub.mjs activate inicio` para restaurar e `node hub.mjs remove v2` para excluir definitivamente uma versão inativa chamada v2.

## Limites desta edição

- Um operador confiável, uma máquina e um site estático. Até 24 versões, 1.000 arquivos e 8 MiB por versão.
- Cada pasta precisa de `index.html` na raiz. Extensões aceitas em minúsculas incluem html, css, js, json, png, jpg, jpeg, svg, webp, ico, woff2 e txt. A política padrão bloqueia recursos externos e scripts inline.
- Envie apenas arquivos públicos. Arquivos JSON também podem conter segredos. O histórico local não substitui uma cópia independente dos dados.
- Esta edição adapta os módulos de arquivos e publicação do Agent Node do OceanoHub. Funciona sem assinatura, plano de controle externo, terminal remoto ou orquestração de máquinas.

[Como contribuir](CONTRIBUTING.md) · [Segurança](SECURITY.md) · [Licença](LICENSE) · [Histórico](CHANGELOG.md)
