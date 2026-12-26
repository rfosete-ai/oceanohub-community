# OceanoHub Community · Lite

[Experimentar a demonstração](https://oceanohub.com/apps/oceanohub-community/demo/) · [Comparativos](docs/COMPARE.md) · [Instalação rápida](README.md#quick-install) · [Discussões](https://github.com/rfosete-ai/oceanohub-community/discussions)

**Edição gratuita e de código aberto do [OceanoHub](https://oceanohub.com/).** A versão completa é proprietária e seu código permanece privado. A comunidade pode estudar, modificar e distribuir esta edição sob a [licença MIT](LICENSE) e propor melhorias por [pull request](CONTRIBUTING.md).

[OceanoHub original](https://oceanohub.com/) · [Página oficial da Community](https://oceanohub.com/apps/oceanohub-community/) · [Planejar uma VM](https://oceanohub.com/apps/oceanohub-community/planejador/) · [Código-fonte em ZIP](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.6.0.zip)

*Deploy a static website to a small Oracle Cloud or Google Cloud VM and roll back releases from a private dashboard.* [English quick start](docs/cloud/en.md) · [Cloud guides in 40 languages](docs/cloud/README.md)

**Hospede um site estático na sua própria VM da Oracle Cloud ou do Google Cloud.** Publique uma pasta de HTML, CSS e JavaScript, acompanhe CPU, memória e disco e volte à versão anterior pelo painel. Um portfólio, uma página de projeto ou um site de documentação cabem nessa proposta.

[Português](docs/NUVEM.md) · [English](README.en.md) · [Español](docs/cloud/es.md) · [Français](docs/cloud/fr.md) · [简体中文](docs/cloud/zh-Hans.md) · [हिन्दी](docs/cloud/hi.md) · [العربية](docs/cloud/ar.md) · **[Todos os 40 idiomas](docs/cloud/README.md)**

[Prévia 0.6.0](https://github.com/rfosete-ai/oceanohub-community/releases/tag/v0.6.0) · [Licença MIT](LICENSE) · [Galeria](docs/GALERIA.md) · [Arquitetura](docs/ARQUITETURA.md) · [Testes](docs/TESTES.md)

## Baixe a versão 0.6.0

O servidor, a CLI e a renderização inicial do painel são escritos em Rust. O executável inclui a interface e o planejador. Para rodar o painel, basta o executável. A instalação como serviço usa Python 3 e systemd. O HTTPS é opcional e usa Caddy.

| Plataforma | Download | Depois de extrair |
| --- | --- | --- |
| Oracle Cloud Ampere A1 | [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/oceanohub-community-0.6.0-linux-arm64.tar.gz) | [Instalar na VM](docs/NUVEM.md#instalar) |
| Google Cloud e2-micro | [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/oceanohub-community-0.6.0-linux-x64.tar.gz) | [Instalar na VM](docs/NUVEM.md#instalar) |
| Windows 10 ou 11 | [Windows x64 portátil](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/oceanohub-community-0.6.0-windows-x64.zip) | Abra o PowerShell e rode `.\oceanohub.exe demo` |

Confira o [SHA-256 do arquivo](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/SHA256SUMS) antes de extrair. [Instalação e atualização](INSTALL.md) · [Compilar com Cargo](docs/TESTES.md#compilar).

![Painel de controle com recursos do servidor e histórico de publicações](docs/painel.png)

*Demonstração com indicadores ilustrativos.* [Publicar uma pasta](docs/publicar.png) · [Restaurar uma versão](docs/restaurar.png) · [Configurar HTTPS](docs/caddy.png) · [Ver no celular](docs/celular.png)

## Escolha seu idioma

O painel, o planejador e os [guias de instalação](docs/cloud/README.md) estão disponíveis em **40 idiomas**, com opções separadas para chinês simplificado e tradicional. Na primeira visita, o navegador indica o idioma. Se nenhum dos idiomas preferidos estiver disponível, a interface abre em inglês.

Escolha **Idioma** para trocar sem recarregar a tela. **Automático** volta a seguir o navegador. O painel e o planejador aberto pelo menu compartilham a escolha no mesmo endereço. O site oficial e o HTML baixado têm armazenamento separado. Se o navegador bloquear o armazenamento, a troca vale para a página aberta.

## Use as franquias gratuitas da nuvem

O OceanoHub Community é gratuito. Os dois provedores oferecem franquias que podem cobrir uma VM pequena. **Escolha apenas um.** Confira na sua conta o custo de IP público, disco e tráfego antes de criar recursos. Créditos de boas-vindas expiram.

| Onde instalar | Configuração sugerida para a faixa gratuita | Primeiro passo |
| --- | --- | --- |
| **Oracle Cloud** | Ampere A1, 1 OCPU, 2 GB de RAM e 50 GB de disco na região principal, se houver capacidade | [Franquias](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Criar conta](https://www.oracle.com/cloud/free/) · [Seguir o guia da Oracle](docs/NUVEM.md#oracle-cloud) |
| **Google Cloud** | Uma `e2-micro` em região elegível dos EUA, disco padrão de 20 GB, acesso privado por IAP sem IPv4 externo | [Franquias](https://cloud.google.com/free/docs/free-cloud-features) · [Criar conta](https://cloud.google.com/free) · [Seguir o guia do Google](docs/NUVEM.md#google-cloud) |

[Abra o planejador no site oficial](https://oceanohub.com/apps/oceanohub-community/planejador/) ou **[baixe o planejador offline](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/oceanohub-planner.html)** e abra o HTML no navegador. Ele começa com o [perfil econômico](docs/NUVEM.md#perfil-economico) e compara o uso previsto da conta com as franquias. O JSON gerado serve para preencher o console manualmente. Nenhum recurso é criado.

Se você usa a linha de comando, o projeto traz [perfis para gcloud e OCI CLI](deploy/profiles/README.md) com disco, tamanho da VM e rede privada predefinidos. Use uma única forma de criação para evitar máquinas duplicadas.

Para E2, recomendamos o Google. Na Oracle, a Ampere A1 permite chegar a 2 OCPUs e 12 GB de RAM com até 200 GB de volumes compartilhados na região principal, dentro das franquias. Consulte as [opções se faltar capacidade](docs/NUVEM.md#se-a-oracle-negar-a-criação) antes de migrar para uma conta paga.

**Onde o site fica?** O servidor roda na nuvem. O endereço `127.0.0.1:3420` abre o painel no seu computador por um túnel SSH. Para receber visitantes, [configure seu domínio e HTTPS](docs/NUVEM.md#site-publico) e exponha somente o site. A VM privada do Google precisa de uma rota pública adicional para essa etapa, que pode gerar custos.

**Como instalar?** O [passo a passo](docs/NUVEM.md) vai do cadastro até a primeira publicação em Ubuntu 24.04. Há um pacote offline para cada arquitetura. A versão Community atende um operador e um site por VM.

## Prefere conhecer o painel antes de criar uma conta?

Extraia o pacote da sua plataforma em uma pasta vazia. Use `.\oceanohub.exe demo` no Windows ou `./bin/oceanohub demo` no Linux. Se preferir compilar a partir do código-fonte, rode `cargo run --locked --release -- demo` na pasta do `Cargo.toml`.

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

No Linux, na pasta do pacote, use os comandos abaixo. No Windows, substitua `./bin/oceanohub` por `.\oceanohub.exe`.

```sh
./bin/oceanohub init
./bin/oceanohub publish meu-site example
./bin/oceanohub check
./bin/oceanohub serve
```

O `init` prepara a chave e a versão `inicio` no primeiro uso. Nos próximos inícios, use `serve`. No mesmo diretório e ambiente, o comando `list` exibe o histórico, `activate inicio` restaura o exemplo e `remove meu-site` exclui uma versão inativa. Para atualizar da 0.4.0, use a mesma pasta de dados e execute `check` antes de iniciar o novo servidor. [Guia de atualização da VM](docs/NUVEM.md#7-atualize-ou-encerre).

## Limites desta edição

- Um operador confiável, uma máquina e um site estático. Até 24 versões, 1.000 arquivos e 8 MiB por versão.
- Cada pasta precisa de `index.html` na raiz. Extensões aceitas em minúsculas incluem html, css, js, json, png, jpg, jpeg, svg, webp, ico, woff2 e txt. A política padrão bloqueia recursos externos e scripts inline.
- Envie apenas arquivos públicos. Arquivos JSON também podem conter segredos. O histórico local não substitui uma cópia independente dos dados.
- A edição Lite roda de forma independente, sem assinatura ou conexão a um servidor do OceanoHub. Recursos da edição completa, como gerenciamento de várias máquinas e terminal remoto, ficam fora deste projeto.

[Como contribuir](CONTRIBUTING.md) · [Segurança](SECURITY.md) · [Licença](LICENSE) · [Histórico](CHANGELOG.md)

## Créditos

O [OceanoHub original](https://oceanohub.com/) é o projeto que deu origem à edição Community. Esta edição preserva o fluxo de publicação do original em um escopo menor. [Conheça a edição Lite no site oficial](https://oceanohub.com/apps/oceanohub-community/).
