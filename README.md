# OceanoHub Community

[OceanoHub original](https://oceanohub.com/) · [Página oficial da Community](https://oceanohub.com/apps/oceanohub-community/) · [Planejar uma VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Baixar ZIP](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.4.0.zip)

*Deploy a static website to a small Oracle Cloud or Google Cloud VM and roll back releases from a private dashboard.* [English quick start](docs/cloud/en.md) · [Cloud guides in 40 languages](docs/cloud/README.md)

**Hospede um site estático na sua própria VM da Oracle Cloud ou do Google Cloud.** Publique uma pasta de HTML, CSS e JavaScript, acompanhe CPU, memória e disco e volte à versão anterior pelo painel. Um portfólio, uma página de projeto ou um site de documentação cabem nessa proposta.

[Português](docs/NUVEM.md) · [English](README.en.md) · [Español](docs/cloud/es.md) · [Français](docs/cloud/fr.md) · [简体中文](docs/cloud/zh-Hans.md) · [हिन्दी](docs/cloud/hi.md) · [العربية](docs/cloud/ar.md) · **[Todos os 40 idiomas](docs/cloud/README.md)**

[Prévia 0.4.0](https://github.com/rfosete-ai/oceanohub-community/releases/tag/v0.4.0) · [Licença MIT](LICENSE) · [Galeria](docs/GALERIA.md) · [Arquitetura](docs/ARQUITETURA.md) · [Testes](docs/TESTES.md)

## Escolha seu idioma

O painel, o planejador e os [guias de instalação](docs/cloud/README.md) estão disponíveis em **40 idiomas**, com opções separadas para chinês simplificado e tradicional. Na primeira visita, o navegador indica o idioma. Se nenhum dos idiomas preferidos estiver disponível, a interface abre em inglês.

Escolha **Idioma** para trocar sem recarregar a tela. **Automático** volta a seguir o navegador. O painel e o planejador aberto pelo menu compartilham a escolha no mesmo endereço. O site oficial e o HTML baixado têm armazenamento separado. Se o navegador bloquear o armazenamento, a troca vale para a página aberta.

## Use as franquias gratuitas da nuvem

O OceanoHub Community é gratuito. Os dois provedores oferecem franquias que podem cobrir uma VM pequena. **Escolha apenas um.** Confira na sua conta o custo de IP público, disco e tráfego antes de criar recursos. Créditos de boas-vindas expiram.

| Onde instalar | Configuração sugerida para a faixa gratuita | Primeiro passo |
| --- | --- | --- |
| **Oracle Cloud** | Ampere A1, 1 OCPU, 2 GB de RAM e 50 GB de disco na região principal, se houver capacidade | [Criar conta](https://www.oracle.com/cloud/free/) · [Seguir o guia da Oracle](docs/NUVEM.md#oracle-cloud) |
| **Google Cloud** | Uma `e2-micro` em região elegível dos EUA, disco padrão de 20 GB, acesso privado por IAP sem IPv4 externo | [Criar conta](https://cloud.google.com/free) · [Seguir o guia do Google](docs/NUVEM.md#google-cloud) |

[Abra o planejador no site oficial](https://oceanohub.com/apps/oceanohub-community/planejador/) ou **[baixe o planejador offline](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.4.0/oceanohub-planner.html)** e abra o HTML no navegador. Ele começa com o [perfil econômico](docs/NUVEM.md#perfil-economico) e compara o uso previsto da conta com as franquias. O JSON gerado serve para preencher o console manualmente. Nenhum recurso é criado.

Se você usa a linha de comando, o projeto traz [perfis para gcloud e OCI CLI](deploy/profiles/README.md) com disco, tamanho da VM e rede privada predefinidos. Use uma única forma de criação para evitar máquinas duplicadas.

Para E2, recomendamos o Google. Na Oracle, a Ampere A1 permite chegar a 2 OCPUs e 12 GB de RAM com até 200 GB de volumes compartilhados na região principal, dentro das franquias. Consulte as [opções se faltar capacidade](docs/NUVEM.md#se-a-oracle-negar-a-criação) antes de migrar para uma conta paga.

**Onde o site fica?** O servidor roda na nuvem. O endereço `127.0.0.1:3420` abre o painel no seu computador por um túnel SSH. Para receber visitantes, [configure seu domínio e HTTPS](docs/NUVEM.md#site-publico) e exponha somente o site. A VM privada do Google precisa de uma rota pública adicional para essa etapa, que pode gerar custos.

**Como instalar?** O [passo a passo](docs/NUVEM.md) vai do cadastro até a primeira publicação em Ubuntu 24.04. Há um pacote offline para cada arquitetura. A versão Community atende um operador e um site por VM.

![Painel de controle com recursos do servidor e histórico de publicações](docs/painel.png)

*Demonstração com indicadores ilustrativos.* [Publicar uma pasta](docs/publicar.png) · [Restaurar uma versão](docs/restaurar.png) · [Configurar HTTPS](docs/caddy.png) · [Ver no celular](docs/celular.png)

## Prefere conhecer o painel antes de criar uma conta?

Baixe o [código-fonte em ZIP](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.4.0.zip), extraia e abra o terminal na pasta que contém `hub.mjs`. Com [Node.js](https://nodejs.org/) 22.17+ ou 24, execute o comando abaixo. Não é preciso instalar pacotes npm, Docker ou banco de dados.

```sh
node hub.mjs demo
```

1. Abra o [painel](http://127.0.0.1:3420) e clique em **Abrir site**.
2. Edite uma cópia de `example/index.html`. Clique em **Nova publicação** e escolha a pasta que contém o arquivo. Dê à versão um nome como `meu-site-v2`.
3. Abra o arquivo privado `.oceano-demo/admin.key` em um editor local, copie a chave e confirme a publicação. Não a compartilhe.
4. Para voltar, clique em **Ativar** na linha de `inicio`. O site muda imediatamente. Atualize a página para vê-lo.

Para encerrar, use Ctrl+C. Execute o mesmo comando na mesma pasta para retomar a demonstração com a chave e o histórico intactos. A demonstração usa `.oceano-demo`, independentemente de `OCEANO_HOME`.

## Teste opcional de HTTPS no computador

No painel, escolha **Domínio e HTTPS → Teste local**. Com Python 3.10+ e [Caddy 2](https://caddyserver.com/docs/install) disponíveis, execute em outro terminal na pasta do projeto.

```sh
python3 deploy/local_https.py
```

O teste cria um certificado temporário para localhost, confere o redirecionamento e compara a página HTTPS com a original. Ao terminar, fecha o proxy e remove os arquivos temporários. A confiança do sistema permanece inalterada. No Windows, use `py` no lugar de `python3` se necessário.

**Domínio próprio** gera um bloco Caddyfile para copiar. A configuração do servidor e do DNS é uma etapa separada.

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

## Créditos

A edição Community é um projeto do [OceanoHub](https://oceanohub.com/). O produto original reúne a administração de sites, APIs e servidores. Esta edição concentra a publicação de um site estático em um único servidor e tem [licença MIT](LICENSE). [Conheça o projeto no site oficial](https://oceanohub.com/apps/oceanohub-community/).
