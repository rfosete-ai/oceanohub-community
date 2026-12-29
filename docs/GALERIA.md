# Conheça o painel

[Início](../README.md) · [Instalação em nuvem](NUVEM.md) · [Arquitetura](ARQUITETURA.md) · [Como testar](TESTES.md)

As primeiras imagens mostram o guia, o editor e o WordPress da 0.7.0 no Chrome. A loja usa dados de demonstração. A seção de idiomas e as telas seguintes ilustram a 0.6.0. As versões de portfólio e as métricas são exemplos.

## Começar

[Baixe o guia](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html). Escolha um site, um blog ou uma loja. **Testar grátis** abre uma sessão temporária no WordPress Playground. **Usar meu servidor** mostra os requisitos antes da instalação.

![Guia inicial com a opção Loja e o teste gratuito](start.png)

[Ver o guia em tela de celular](start-mobile.png)

## WordPress

Após o [preparo do servidor](WORDPRESS.md), revise o tipo de site e confirme a instalação. O site começa pausado. Para alterar o catálogo depois de retomar, use **Editar · Loja**. O painel também oferece atalhos para mídia e perfil.

![Instalação pelo painel com perfis de site, blog e loja](wordpress-choose.png)

![Gestão da loja de demonstração com versões, último backup, HTTPS e botões de verificação e pausa](wordpress-shop.png)

[Ver o painel no celular](wordpress-mobile.png)

## Arquivos

Use [Arquivos](FILES.md) para montar a página do site estático, enviar imagens e revisar o rascunho. O conteúdo do WordPress usa a biblioteca de mídia.

![Editor de arquivos no navegador, com pasta de imagens e rascunho](files.png)

## Idioma e planejamento

No painel, escolha **Idioma** na barra lateral ou no topo da tela do celular. **Automático** usa as preferências do navegador. A mudança preserva os dados preenchidos. O painel e o planejador têm [40 idiomas](cloud/README.md), com duas formas de escrita do chinês.

[Abra o planejador no site oficial](https://oceanohub.com/apps/oceanohub-community/planejador/) ou use **Planejador de VM** no painel. A previsão é local e o resumo JSON serve para consulta durante a instalação.

![Planejador com estimativa de uso mensal](planejador.png)

## Visão geral e servidor

O cartão superior identifica a versão em produção. **Abrir site** mostra o que um visitante recebe. Abaixo, acompanhe os recursos da máquina e o consumo do processo Rust. O horário na tabela é UTC.

![Versão portfolio-v3, recursos do servidor e três versões disponíveis](painel.png)

### Leitura da direita para a esquerda

A interface acompanha a direção do idioma. O nome da versão e os comandos preservam a ordem de leitura original.

![Painel em árabe, com o menu à direita e os mesmos dados de exemplo](painel-ar.png)

## Nova publicação

Escolha uma pasta que contenha `index.html` na raiz. Confira os arquivos listados, o tamanho e o nome da versão. Ao confirmar com a chave, o site entra no ar. A chave fica fora da área pública.

![Prévia dos arquivos antes da confirmação de envio](publicar.png)

## Voltar a uma versão anterior

Na linha da versão guardada, clique em **Ativar** e confirme. Isso troca o conteúdo em produção sem reenviar a pasta. A versão substituída continua no histórico. A lixeira exclui definitivamente uma versão inativa.

![Confirmação para ativar portfolio-v2](restaurar.png)

## Domínio e HTTPS

Em **Teste local**, copie o comando e execute-o em outro terminal. O teste usa `localhost` e uma autoridade temporária. O resultado aparece no terminal.

![Guia para conferir o HTTPS no computador](dominio.png)

Em **Domínio próprio**, digite o endereço para gerar a configuração do Caddy. O botão **Copiar** só copia texto. Siga o [guia de nuvem](NUVEM.md) para configurar o servidor e o DNS.

![Prévia do bloco Caddyfile para um domínio de exemplo](caddy.png)

## Guia rápido

O guia reúne os limites de envio e os cuidados com os arquivos antes da publicação.

![Painel com o guia rápido aberto](guia.png)

## No celular

A lista de publicações vira uma sequência de cartões. Para acessar um servidor remoto, mantenha a administração em um túnel privado no próprio dispositivo.

<img src="celular.png" alt="Versões e ações empilhadas em tela de 390 pixels" width="390">
