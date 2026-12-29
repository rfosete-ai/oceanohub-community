# Histórico

## 0.7.1 — Marca oficial do OceanoHub

- A assinatura azul do [OceanoHub](https://oceanohub.com/) identifica o painel, o guia inicial, o planejador, a demonstração e os READMEs em 40 idiomas.
- O veleiro identifica a aba do navegador. O painel, o guia e o planejador carregam a marca localmente, inclusive sem internet.
- Os sites dos usuários continuam com identidade própria. A edição preserva chaves, publicações e configurações.

## 0.7.0 — Site, blog e loja

- [Guia de início](docs/start.html) em 40 idiomas. Experimente no WordPress Playground e consulte os custos antes de preparar um servidor.
- [WordPress e WooCommerce](docs/WORDPRESS.md) opcionais. Preparo por SSH em Ubuntu 24.04 dedicado, verificação de HTTPS no modo guiado, instalação pausada, backup local, biblioteca de mídia e acesso ao WP Admin.
- [Arquivos](docs/FILES.md) no navegador. Crie uma página com título e texto, edite a versão ativa em rascunho e volte à anterior. O editor detecta alterações concorrentes. Há também instruções para SFTP.
- No Windows x64, abra a demonstração local com dois cliques. As portas explícitas e o uso anterior pela linha de comando continuam disponíveis.
- O instalador padrão mantém o servidor estático. A integração do WordPress requer adesão explícita. Confira a [cobertura dos testes](docs/TESTES.md) antes de receber pedidos.

## 0.6.0 — Prévia da comunidade

- Demonstração estática com publicação, restauração e métricas simuladas em 40 idiomas.
- Instalação Linux com seleção de arquitetura e SHA-256 fixado para cada pacote.
- Guia principal em inglês, versão em português, comparativos, roteiro e formulários de contribuição.

## 0.5.0 — OceanoHub Community Lite em Rust

- O servidor local, a CLI, as métricas e a renderização inicial do painel passam para Rust. O executável inclui a interface, os 41 catálogos de 40 idiomas e o planejador.
- Pacotes para Linux x64, Linux ARM64 e Windows x64. A instalação do serviço usa o executável incluído no pacote e verifica o SHA-256 e a arquitetura.
- Uma instalação nova pode usar `init`. Use `check` para conferir integridade, chave e histórico sem alterar os dados. O formato de disco da 0.4.0 foi preservado.
- A edição Lite é gratuita e aceita contribuições sob a [licença MIT](LICENSE). O código da versão completa do [OceanoHub](https://oceanohub.com/) permanece privado.
- [Como instalar e atualizar](INSTALL.md) · [Testes de compatibilidade](docs/TESTES.md) · [Guias em 40 idiomas](docs/cloud/README.md)

## 0.4.0 — painel e planejador em 40 idiomas

- Seleção automática pelo navegador, escolha manual e suporte à leitura da direita para a esquerda. O painel e o planejador no mesmo endereço compartilham a preferência.
- [Planejador de VM](https://oceanohub.com/apps/oceanohub-community/planejador/) disponível no menu do painel, no site do OceanoHub e em [um único HTML para uso offline](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.4.0/oceanohub-planner.html).
- [Guias de instalação](docs/cloud/README.md) com os nomes dos controles em cada idioma, comandos para a versão 0.4.0 e acesso aos [perfis de VM](deploy/profiles/README.md) para gcloud e OCI CLI.
- [Galeria atualizada](docs/GALERIA.md) e [página oficial da edição Community](https://oceanohub.com/apps/oceanohub-community/) com créditos ao [OceanoHub](https://oceanohub.com/).
- O instalador inclui os catálogos e o planejador. A chave, as versões publicadas e o formato dos dados permanecem os mesmos.

## 0.3.0 — instalação e HTTPS

- Demonstração com um comando, histórico persistente e painel adaptado a telas pequenas.
- Configuração de domínio com prévia do Caddyfile e teste HTTPS em localhost.
- Pacotes de instalação offline para Ubuntu ARM64 e x86-64 com conferência de SHA-256.
- Verificação do site e do painel após instalar. Uma atualização com falha tenta restaurar o programa e a unidade systemd anteriores.
- [Galeria do painel](docs/GALERIA.md), [resultados do laboratório](docs/TESTES.md) e [guia de instalação](docs/NUVEM.md).

## 0.2.0 — prévia da comunidade

- Painel responsivo com métricas, envio de pastas, restauração e exclusão de versões inativas.
- Chave para escritas, serviço systemd e instalador Ubuntu com opção offline.
- Guia de nuvem e teste de reinstalação para o GitHub Actions.

## 0.1.0 — prévia local

- Publicação de sites estáticos com manifesto e restauração de versões.
- Painel local de leitura, exemplo, testes e unidade systemd.
- Guias para uma VM de baixo custo em OCI e Google Cloud. Validação nas nuvens pendente.
