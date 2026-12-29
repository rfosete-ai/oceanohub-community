# Hospede seu site na Oracle Cloud ou no Google Cloud

[Início](../README.md) · [Outros idiomas](cloud/README.md) · [Galeria](GALERIA.md) · [Resultados dos testes](TESTES.md)

[OceanoHub original](https://oceanohub.com/) · [Community](https://oceanohub.com/apps/oceanohub-community/) · [Abrir o planejador](https://oceanohub.com/apps/oceanohub-community/planejador/)

O painel e o planejador seguem os idiomas do navegador. Em **Idioma**, selecione **Português (Brasil)** para ver os nomes deste guia ou **Automático** para seguir o navegador. A opção **Planejador de VM** abre a ferramenta no próprio painel, inclusive em uma instalação privada.

Para começar com **E2**, recomendo a **e2-micro do Google**. Para usar **Arm**, prefira a **Ampere A1 da Oracle**. São ofertas diferentes. [Planeje a configuração sem criar recursos](#perfil-economico).

Você precisa de **uma conta em um dos provedores**, uma VM Ubuntu 24.04 dedicada e um computador para enviar o site. O instalador configura o executável Rust da edição Lite como serviço do sistema. Seu computador pode ser desligado depois da publicação. Enquanto a VM estiver ligada, o serviço continua em execução.

| Quero… | Caminho |
| --- | --- |
| Usar uma VM ARM com a franquia Always Free | [Oracle Cloud](#oracle-cloud) → [instalação](#instalar) |
| Usar uma e2-micro sem IPv4 externo | [Google Cloud](#google-cloud) → [instalação](#instalar) |
| Divulgar a página para visitantes | [Domínio e HTTPS](#site-publico) após a instalação |
| Experimentar sem criar uma conta | [Demonstração no computador](../README.pt-BR.md#prefere-conhecer-o-painel-antes-de-criar-uma-conta) |

<a id="perfil-economico"></a>

## Escolha o perfil econômico

[Baixe o planejador offline](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-planner.html) e abra o arquivo HTML no navegador. Você também o encontra em [`docs/cloud/planejador.html`](cloud/planejador.html) no [ZIP do projeto](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip). Ele compara os recursos previstos com as franquias, sem acessar sua conta ou criar uma VM. Informe o uso das outras máquinas da mesma conta de faturamento. O resultado é uma estimativa que precisa ser conferida no console. Se o cenário ultrapassar uma franquia calculada, o planejador bloqueia a exportação do resumo. O arquivo JSON é uma referência para preenchimento manual. Ele não controla o faturamento da nuvem.

**[WordPress · WooCommerce · Baixar Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [Instalar](./WORDPRESS.md) · [Arquivos · SFTP](./FILES.md)

Site / Blog · 1 GiB · Loja · 2 GiB. Prepare a VM uma vez por SSH. A memória indicada é uma estimativa. Confira os custos antes de aumentar os recursos.

Para testar, abra o HTML e escolha **Testar grátis**. Para hospedar com o assistente, leia o [guia do servidor](WORDPRESS.md) antes de seguir os comandos para o site estático abaixo. O assistente precisa de acesso público para o domínio e de saída para baixar os pacotes. Os exemplos privados deste guia deixam o servidor sem IP público por padrão.

| Perfil | Configuração sugerida | O que conferir |
| --- | --- | --- |
| Google E2 · padrão | `e2-micro`, 20 GB `pd-standard`, rede privada, túnel IAP | Reserve a franquia de horas do mês para essa VM. Sem IPv4 externo, sem NAT e sem balanceador. |
| Oracle A1 · econômico | 1 OCPU, 2 GB de RAM, 50 GB de disco | Comece aqui se você precisa de Arm. Uma VM pequena deixa margem para outros recursos. |
| Oracle A1 · máximo de CPU e RAM | 2 OCPUs, 12 GB de RAM, 50 GB de disco | Em 31 dias são 1.488 horas de OCPU e 8.928 GB-hora de memória. Use só com a franquia disponível. |

A Oracle inclui até **200 GB compartilhados** entre discos de inicialização e volumes em bloco na região principal. Um disco de 50 GB deixa até 150 GB para o restante da conta, se não houver outros volumes. Espaço da VM e limite de publicação do OceanoHub são coisas diferentes. Aumentar o disco não altera o limite de 8 MiB por versão.

![Planejador em modo privado, com os limites de disco, horas e tráfego da e2-micro](planejador.png)

### Prefere usar a linha de comando?

O [ZIP atualizado](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip) já traz os [perfis de entrada de gcloud e OCI CLI](../deploy/profiles/README.md). Eles são opcionais. Se usar um deles, ignore a etapa de criação pelo console. Os dois começam com a rede privada. Na Oracle, o perfil da CLI requer um caminho privado de SSH já disponível. Para acesso direto por IP público, use o procedimento do console abaixo e confira o preço primeiro.

### Antes de criar recursos

**O software é gratuito, com licença MIT.** A franquia mensal depende da conta e pode mudar. O saldo promocional inicial pode mascarar o custo de um recurso pago. Confira o tipo de VM, região, licença da imagem, discos, endereço IP e tráfego de saída. Use [alertas da Oracle](https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/budgetsoverview.htm) ou [alertas do Google](https://docs.cloud.google.com/billing/docs/how-to/budgets). Um aviso por e-mail, por si só, não interrompe gastos.

- **Computador** — instale [Python 3.10 ou superior](https://www.python.org/downloads/) e o cliente SSH. No Windows, use `py` ou `python` se necessário no lugar de `python3` nos comandos do computador.
- **VM** — use uma imagem oficial do Ubuntu Server 24.04 LTS com Python 3, systemd, tar e acesso sudo. Reserve pelo menos 400 MiB livres em `/opt`. Escolha uma VM separada de outros painéis, com as portas locais 3420 e 8080 livres.
- **Privacidade** — só o conteúdo do site pode ser público. Nunca abra 3420 ou 8080 para a internet. O painel permite leitura local e exige a chave de administração para mudanças. Não compartilhe a chave do painel nem a chave privada SSH.

<a id="oracle-cloud"></a>

## A. Oracle Cloud · Ampere A1

1. Entre no [Oracle Cloud Free Tier](https://www.oracle.com/cloud/free/) e escolha a opção de cadastro gratuito. Confirme o e-mail e a identidade. O provedor pode pedir cartão para verificação. Escolha com cuidado a **região principal**. As VMs Always Free devem ficar nela.
2. No [console da Oracle](https://cloud.oracle.com/), abra **Compute → Instances → Create instance**. Use, por exemplo, `oceanohub` como nome. Escolha uma imagem Ubuntu 24.04 para Arm compatível com a oferta e o formato **VM.Standard.A1.Flex**. Comece com **1 OCPU, 2 GB de RAM e 50 GB de volume de inicialização**. Confira a elegibilidade do formato, da imagem e do disco antes de confirmar.
3. Para o acesso SSH direto deste guia, use uma [rede VCN com internet](https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/quickstartnetworking.htm), sub-rede pública, rota pelo Internet Gateway e um IP público cujo custo você conferiu. Nas regras de segurança dessa VM, aceite TCP 22 apenas do seu IP público com prefixo `/32`. Revise as regras padrão. Uma regra geral de SSH continua valendo mesmo se você criar uma segunda regra mais restrita. Não remova o acesso de outras máquinas em redes compartilhadas.
4. Adicione a chave **pública** de um par SSH seu ou peça para a Oracle gerar o par. Guarde a chave **privada** no computador antes de criar a VM. Confira o resumo, crie a instância e espere o estado **Running**. Anote o IP. Veja como [criar](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/launchinginstance.htm) e [acessar](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/accessinginstance.htm) a instância.
5. Na [franquia atual da Oracle](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm), o limite mensal compartilhado de A1 é de 1.500 horas de OCPU e 9.000 GB-hora de RAM. Os 200 GB de armazenamento incluem discos de inicialização e volumes em bloco. Some as outras máquinas da conta. Se faltar capacidade, tente outro domínio de disponibilidade elegível na mesma região ou aguarde. A Oracle pode recuperar instâncias ociosas.

### Por que o Google para E2?

Na Oracle, `VM.Standard.E2.1.Micro` é uma opção AMD diferente da `e2-micro` do Google. Em regiões com vários domínios de disponibilidade, a Oracle restringe seu E2 gratuito a um único domínio. Pode ser difícil encontrar capacidade. Para x86-64, a alternativa deste guia é o [Google Cloud](#google-cloud), que permite escolher entre três regiões elegíveis. A disponibilidade varia em ambos. Criar uma conta e encontrar capacidade para a VM são etapas distintas.

### Se a Oracle negar a criação

| Sintoma | O que fazer primeiro |
| --- | --- |
| Cadastro ou verificação do cartão recusados | Confira país, nome, endereço de faturamento e se o cartão é aceito. Consulte o emissor e o [suporte de cadastro](https://www.oracle.com/cloud/free/faq/). Use os dados reais da sua conta. |
| `Out of host capacity` | Deixe o domínio de falha automático. Para A1, tente 1 OCPU e 2 GB, outro domínio de disponibilidade elegível na região principal ou aguarde. Verifique a lista de instâncias antes de repetir. [Orientação da Oracle](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/troubleshooting-out-of-host-capacity.htm). |
| `LimitExceeded` ou cota do compartimento | Confira **Limits, Quotas and Usage**, recursos existentes e [cotas do compartimento](https://docs.oracle.com/en-us/iaas/Content/Quotas/Concepts/resourcequotas.htm). Um aumento de limite técnico não amplia a franquia gratuita. |
| Valor inesperado na estimativa ou no relatório | Pare antes de confirmar. Confira região, imagem, forma, outros discos, desempenho adicional, backups, endereços e tráfego. Se já provisionou, filtre o relatório de custos por serviço e compartimento. |

### E se a conta já for Pay As You Go?

A [Oracle explica o que muda no PAYG](https://www.oracle.com/cloud/free/faq/). Uma conta paga elegível pode aproveitar o Always Free e ter acesso a suporte ou limites diferentes. **O PAYG permite cobranças e não garante capacidade.** Não é necessário mudar de plano para seguir este guia.

1. Separe o projeto em um compartimento. Reveja o consumo da conta toda, inclusive de outros compartimentos. Confira quanto resta da franquia.
2. Configure um orçamento pequeno e alertas de consumo real e previsto. Se administrar as cotas, restrinja os recursos do compartimento aos tipos necessários. As cotas controlam recursos e não são um teto universal em dinheiro.
3. Se o erro persistir, abra um chamado pelo console com a região, o formato, o horário e o ID da solicitação. Não envie chaves ou senhas. Se não aceitar risco de cobranças, não migre para PAYG apenas para tentar conseguir vaga.

**Próximo passo** — [prepare o pacote ARM64](#instalar). Nos comandos, substitua `KEY` pelo caminho da chave privada e `HOST` pelo IP da VM. No Linux e macOS, restrinja o arquivo da chave ao seu usuário, por exemplo com `chmod 600 "KEY"`. No primeiro acesso confira a identidade do servidor.

<a id="google-cloud"></a>

## B. Google Cloud · Compute Engine

1. Acesse o [Google Cloud Free Tier](https://cloud.google.com/free), faça o cadastro ou entre em uma conta existente. Crie um projeto para o site, confirme a conta de faturamento e anote o **ID do projeto**. A avaliação inicial usa créditos temporários. Para manter os recursos depois que a avaliação terminar, é preciso ter uma conta de faturamento paga ativa. O consumo elegível continua na franquia, e os excedentes podem ser cobrados. Se deixar a avaliação expirar sem migrar, os recursos param e os dados podem ser excluídos. [Confira as regras vigentes](https://docs.cloud.google.com/free/docs/free-cloud-features).
2. Abra [Compute Engine → Instâncias de VM](https://console.cloud.google.com/compute/instances), ative a API do Compute Engine, escolha **Criar instância** e use uma zona de `us-central1`, `us-east1` ou `us-west1`, por exemplo `us-central1-a`. Escolha **E2 → e2-micro**, provisionamento padrão, sem Spot ou GPU. A zona de São Paulo não faz parte dessa oferta.
3. Use Ubuntu 24.04 LTS comum, sem licença Pro, com **20 GB de disco permanente padrão** (`pd-standard`). Confira o tipo, pois o console pode sugerir um disco balanceado. A franquia combina as horas de todas as e2-micro elegíveis até o equivalente a uma VM no mês, 30 GB-mês de disco padrão e 1 GB de saída mensal da América do Norte para destinos elegíveis, exceto China e Austrália.
4. Em **Rede → interfaces de rede**, escolha **Nenhum** para IPv4 externo. Deixe HTTP e HTTPS públicos desmarcados nesta etapa. O [IPv4 externo](https://cloud.google.com/vpc/network-pricing) tem cobrança própria. Evite criar Cloud NAT ou balanceador para instalar. Confira a estimativa e só então crie a VM.
5. Para o acesso privado, ative a API do Identity-Aware Proxy (IAP). Permita TCP 22 da faixa `35.235.240.0/20` na rede da máquina, com uma tag de rede exclusiva aplicada à regra e à VM. Confira se outra regra não deixa SSH aberto para a internet. O operador precisa das permissões de SSH e de túnel IAP (`roles/iap.tunnelResourceAccessor`) para essa máquina. Siga o [guia oficial do IAP](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding), inclusive as permissões de OS Login se estiver ativo.
6. No computador, [instale a CLI gcloud](https://docs.cloud.google.com/sdk/docs/install), execute `gcloud init` e selecione a conta e o projeto corretos. Substitua `PROJECT_ID`, `VM` e `ZONE` pelo ID, nome e zona reais nos comandos. A conexão passa por IAP e dispensa IP externo para administrar o servidor.

**Próximo passo** — [prepare o pacote x64](#instalar). Uma VM sem saída para a internet precisa ter os pré-requisitos já instalados. O pacote já leva o executável e o painel.

<a id="instalar"></a>

## 1. Prepare o pacote no computador

**Atalho para os pacotes prontos** — [Oracle A1 · Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) ou [Google e2-micro · Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz). Anote o valor do arquivo escolhido em [SHA256SUMS](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS) e vá para a etapa 2. Para verificar o arquivo no Windows use `Get-FileHash -Algorithm SHA256 -LiteralPath "NOME_DO_PACOTE"`.

**Download com verificação automática** — Baixe o [ZIP da versão 0.7.1](https://github.com/rfosete-ai/oceanohub-community/archive/refs/tags/v0.7.1.zip), extraia-o e abra um terminal na pasta que contém `Cargo.toml`. Execute **só o comando do seu provedor**. A arquitetura é a da VM, independentemente do processador do seu computador.

**Oracle Cloud**

```sh
python3 deploy/prepare.py --arch arm64
```

**Google Cloud**

```sh
python3 deploy/prepare.py --arch x64
```

O script baixa o pacote Linux da versão 0.7.1 e compara seu SHA-256 com o [manifesto da publicação](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS). Guarde o valor impresso para conferir a transferência. Se o pacote já existir, use outra pasta com `--output OUTRA_PASTA`. A compilação local opcional usa `--binary CAMINHO` para indicar um binário Linux musl da arquitetura escolhida.

## 2. Transfira o arquivo e entre na VM

No computador, abra a pasta do pacote. Cada bloco copia o arquivo como `oh-community-0.7.1.tar.gz` no diretório pessoal remoto. Se já existir ali uma cópia que você precisa preservar, mova-a antes da transferência.

**Oracle Cloud**

```sh
scp -i "KEY" oceanohub-community-0.7.1-linux-arm64.tar.gz ubuntu@HOST:~/oh-community-0.7.1.tar.gz
ssh -i "KEY" ubuntu@HOST
```

**Google Cloud**

```sh
gcloud compute scp oceanohub-community-0.7.1-linux-x64.tar.gz VM:~/oh-community-0.7.1.tar.gz --project=PROJECT_ID --zone=ZONE --tunnel-through-iap
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap
```

## 3. Instale na VM

Na sessão SSH, verifique o arquivo recebido e a arquitetura. Para Oracle A1, espere `aarch64`. Para a e2-micro, espere `x86_64`.

```sh
uname -m
sha256sum "$HOME/oh-community-0.7.1.tar.gz"
```

**Se o SHA-256 divergir, pare.** Confira se enviou o pacote correto. Se o hash coincidir com o impresso no computador, prossiga na mesma sessão. O instalador usa uma conta de serviço chamada `oceano`.

```sh
work=$(mktemp -d) &&
tar -xzf "$HOME/oh-community-0.7.1.tar.gz" -C "$work" &&
cd "$work/oceanohub-community" &&
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

Procure **OK** e o hash da página. Em uma instalação nova, o serviço publica o exemplo `inicio`. Em uma atualização, ele confere a chave e o site existente. O serviço inicia com a VM. Somente em um terminal privado, consulte a chave de escrita com `sudo cat /var/lib/oceanohub/admin.key`. Guarde-a em local seguro. Mantenha o programa em `/opt/oceanohub` e os dados em `/var/lib/oceanohub`.

<details>
<summary>Alternativa para quem já compilou o executável Rust</summary>

Transfira uma cópia confiável do código da mesma versão e o executável Linux musl para a VM. Na raiz do projeto, substitua `CAMINHO` pelo caminho do executável e `HASH` pelo seu SHA-256 calculado antes do envio. O instalador trabalha sem baixar dependências.

```sh
sudo python3 deploy/install.py --offline CAMINHO --sha256 HASH --check &&
sudo python3 deploy/install.py --offline CAMINHO --sha256 HASH &&
python3 deploy/check.py
```

</details>

## 4. Abra o painel pelo túnel SSH

Em **outro terminal no computador**, abra o túnel do seu provedor e deixe esse terminal aberto. Se estiver rodando uma demonstração local, encerre-a primeiro com Ctrl+C.

**Oracle Cloud**

```sh
ssh -i "KEY" -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@HOST
```

**Google Cloud**

```sh
gcloud compute ssh VM --project=PROJECT_ID --zone=ZONE --tunnel-through-iap -- -N -L 127.0.0.1:3420:127.0.0.1:3420 -L 127.0.0.1:8080:127.0.0.1:8080
```

Abra o [painel](http://127.0.0.1:3420) e o [site](http://127.0.0.1:8080) no seu navegador. Use literalmente `127.0.0.1` para o painel. **A VM roda o serviço.** O túnel só traz as duas portas privadas para o seu computador. Ao fechar esse túnel, o painel deixa de abrir no computador, mas o serviço continua na VM.

## 5. Publique seu primeiro site

1. Use uma pasta de arquivos públicos com `index.html` na raiz. Para experimentar, copie a pasta `example` e edite o título da página. Não envie a raiz do projeto, chaves ou dados de clientes.
2. Em **Nova publicação**, escolha a pasta e dê um nome inédito, como `portfolio-v1`. Revise a lista, informe a chave de administração e clique em **Confirmar**.
3. Clique em **Abrir site** e confira o resultado. Se necessário, clique em **Ativar** na linha de `inicio` para restaurar o exemplo. Sua versão permanece no histórico. [Confira as telas](GALERIA.md).

A Community aceita um site estático, um operador, 24 versões e até 1.000 arquivos e 8 MiB por versão. Use CSS e JavaScript em arquivos locais separados. A política padrão bloqueia scripts embutidos e recursos externos.

<a id="site-publico"></a>

## 6. Leve o site ao seu domínio

A instalação privada só atende quem tem acesso ao túnel. Para receber visitantes, a VM precisa de um caminho de entrada público e de acesso para emitir certificados. Na configuração sem IP externo do Google, planeje essa etapa separadamente e confira o preço antes de habilitar um endereço público. O serviço de DNS, o domínio e a rede podem ter custos. **Nunca aponte o domínio para 127.0.0.1.**

**Opção para economizar IPv4 no Google.** Se seus visitantes têm IPv6, avalie uma [sub-rede com IPv6 externo](https://docs.cloud.google.com/vpc/docs/ipv6-support). O [Google não cobra pelo endereço IPv6 externo atribuído à VM](https://cloud.google.com/vpc/network-pricing). O tráfego e serviços adicionais podem ser cobrados. Use DNS AAAA, confira o firewall IPv6 e valide o acesso. Pessoas em redes apenas IPv4 não conseguem acessar diretamente um site somente IPv6. Manter o acesso privado por IAP é a opção mais simples para começar.

1. Instale [Caddy 2](https://caddyserver.com/docs/install) como serviço na VM. Ele não vem no pacote offline. Aponte o registro A do seu domínio para o IPv4 público da VM. Crie AAAA apenas se o IPv6 também funcionar. Libere TCP 80 e 443 no provedor e no firewall da VM. Mantenha a administração por túnel.
2. No painel, abra **Domínio e HTTPS → Domínio próprio**. Digite seu domínio sem protocolo nem caminho. Copie o bloco para `/etc/caddy/Caddyfile`, preservando os outros sites e evitando blocos duplicados. A tela gera a configuração. A aplicação e o DNS são feitos por você.
3. Confira o destino do proxy. Só a porta local **8080** deve receber visitantes. O exemplo a seguir usa um domínio reservado para documentação. Substitua-o pelo endereço real.

```caddyfile
site.example.org {
    encode gzip
    reverse_proxy 127.0.0.1:8080
}
```

Valide o arquivo na VM. Recarregue o serviço apenas se a configuração estiver correta. O [HTTPS automático](https://caddyserver.com/docs/automatic-https) pode levar alguns minutos.

```sh
sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy
```

Na pasta extraída do pacote, substitua `SEU_DOMINIO` pelo nome público real, sem `https://`.

```sh
python3 deploy/check.py --domain SEU_DOMINIO
```

O diagnóstico compara o conteúdo do site, verifica o certificado e confere o isolamento de `/metrics`. Um CDN ou uma rede que bloqueie a conexão da VM ao próprio IP público pode interferir nessa verificação. Abra o site também em outro dispositivo fora da rede, sem o túnel. O painel deve continuar privado.

<details>
<summary>Conferir HTTPS localmente sem alterar DNS</summary>

No mesmo ambiente em que o site responde em 127.0.0.1:8080, com o painel ativo e [Caddy 2](https://caddyserver.com/docs/install) disponível, execute `python3 deploy/local_https.py`. Para um executável fora do PATH, acrescente `--caddy CAMINHO`. O pacote offline não inclui Caddy.

A verificação inicia um proxy temporário em 127.0.0.1, redireciona http://localhost:8081 para https://localhost:8443 e confia na autoridade temporária somente no cliente do teste. Confere conteúdo e isolamento de /metrics e encerra o processo. Dispensa alterações do DNS e do arquivo hosts.

</details>

## 7. Atualize ou encerre

**Da 0.4.0 para a 0.7.1**, repita as etapas 1 a 3 com o novo pacote. O serviço usa o mesmo diretório `/var/lib/oceanohub` e troca o servidor antigo por `/opt/oceanohub/oceanohub serve`. A configuração do Caddy continua apontando para 8080. Para conferir a versão, use `/opt/oceanohub/oceanohub --version`.

Pare de publicar e preserve o diretório de dados em um local privado separado. Gere a nova versão e execute a instalação na pasta nova. O serviço terá uma breve interrupção. Se a nova versão falhar nas verificações, o instalador tenta restaurar o programa e a unidade systemd anteriores. Essa recuperação não desfaz alterações manuais nos dados nem cobre perda de disco. A versão manual 0.1 precisa de migração para uma VM separada.

| Sintoma | Verificação |
| --- | --- |
| Porta ocupada ou pasta de outra instalação | Confira a máquina. Não pare serviços de produção. |
| Painel inacessível | Verifique o túnel e execute `sudo systemctl status oceanohub --no-pager` e `sudo journalctl -u oceanohub -n 30`. |
| O site abre e o painel rejeita o acesso | Abra http://127.0.0.1:3420 no próprio computador e use a chave da instância correta. |
| Envio falha | Confira index.html, extensões, tamanho, nome inédito e limite de 24 versões. |
| Instalação offline incompatível | Rode `uname -m`. A saída aarch64 corresponde a arm64 e x86_64 a x64. |

**Ao encerrar o uso**, guarde uma cópia privada dos dados e decida quais recursos manter. No painel do provedor confira a VM, os discos, IPs reservados, snapshots, NAT e balanceadores. Remova apenas os que pertencem ao projeto e não são mais necessários. Verifique o faturamento depois. Parar a VM pode deixar recursos cobrados.

[Voltar ao início](../README.md) · [Outros idiomas](cloud/README.md) · [Segurança](../SECURITY.md)
