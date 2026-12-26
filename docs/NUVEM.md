# OceanoHub em Ubuntu 24.04

Escolha uma VM exclusiva para a Community. O painel e o site usam as portas locais 3420 e 8080. Instalar na mesma máquina de outra edição que já ocupe essas portas causaria conflito. Use uma imagem com Python 3, systemd, tar, acesso SSH e pelo menos 400 MiB livres em /opt.

**Para experimentar sem criar recursos**, execute `node hub.mjs demo` no computador e abra o [painel](http://127.0.0.1:3420). O [relatório do laboratório](TESTES.md) separa os testes locais da implantação nos provedores.

## 1. Escolha a máquina

| Provedor | Perfil sugerido | Arquitetura do pacote |
| --- | --- | --- |
| Oracle Cloud | VM.Standard.A1.Flex, 1 OCPU, 2 GB de RAM, disco de 50 GB | arm64 |
| Google Compute Engine | e2-micro comum, Ubuntu sem licença paga, 20 GB de pd-standard | x64 |

A licença MIT é gratuita. Confirme franquias, recursos já usados, preço estimado, disco, transferência de dados e endereço público antes de criar a VM. Um alerta de orçamento avisa sobre o consumo e não impede cobranças.

### Oracle Cloud Infrastructure

Escolha a região principal da conta, confira a indicação Always Free e adicione sua chave SSH pública. Se não houver capacidade, tente outro domínio de disponibilidade elegível ou aguarde. Revise a utilização agregada de CPU, memória e volumes nas [regras da Oracle](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm). Instâncias ociosas podem ser recuperadas pelo provedor. Restrinja o SSH à sua origem.

### Google Cloud

A [franquia do Google Cloud](https://docs.cloud.google.com/free/docs/free-cloud-features) considera a utilização mensal combinada nas regiões us-central1, us-east1 e us-west1. Verifique se selecionou disco persistente padrão. Há cobrança possível por [IPv4 externo e tráfego](https://cloud.google.com/vpc/network-pricing).

Para o laboratório privado, selecione **Nenhum** em IPv4 externo. Evite adicionar NAT ou balanceador. Use [SSH via IAP](https://cloud.google.com/iap/docs/using-tcp-forwarding) com API e permissões adequadas, acesso SSH e uma regra TCP 22 de 35.235.240.0/20 restrita à VM. Sem saída para a internet, use o pacote offline e uma imagem com os pré-requisitos instalados.

## 2. Prepare o pacote no computador

O caminho mais simples é usar Python 3.10+ em uma estação conectada. Na raiz do código-fonte escolha um comando. No Windows, substitua python3 por py se necessário.

```sh
# Oracle A1
python3 deploy/prepare.py --arch arm64

# Google e2-micro
python3 deploy/prepare.py --arch x64
```

O comando baixa a distribuição oficial do Node 24 para Linux, confere o SHA-256 e cria um arquivo para o destino escolhido. Guarde o hash do pacote impresso no terminal e confira-o novamente na VM. Para usar um download existente, acrescente `--offline CAMINHO --sha256 HASH` com o nome original do arquivo e o valor do [manifesto oficial](https://nodejs.org/dist/latest-v24.x/SHASUMS256.txt). Para gerar outro pacote sem substituir o anterior, use `--output OUTRA_PASTA`.

## 3. Transfira e conecte

Escolha apenas o seu provedor. Substitua HOST pelo endereço do servidor, VM pelo nome da instância e ZONA pela zona. Use o projeto correto no gcloud. Execute na pasta em que o pacote foi gerado.

**Oracle** com chave SSH configurada no computador

```sh
scp oceanohub-community-0.3.0-linux-arm64.tar.gz ubuntu@HOST:~/
ssh ubuntu@HOST
```

**Google** com gcloud autenticado e IAP

```sh
gcloud compute scp oceanohub-community-0.3.0-linux-x64.tar.gz VM:~/ --zone=ZONA --tunnel-through-iap
gcloud compute ssh VM --zone=ZONA --tunnel-through-iap
```

## 4. Instale na VM

Use uma pasta de extração vazia a cada instalação. Troque arm64 por x64 se necessário.

```sh
PACOTE="$HOME/oceanohub-community-0.3.0-linux-arm64.tar.gz"
sha256sum "$PACOTE"
```

Só continue se o resultado for igual ao hash impresso no computador que gerou o pacote.

```sh
PASTA=$(mktemp -d)
tar -xzf "$PACOTE" -C "$PASTA"
cd "$PASTA/oceanohub-community"
sudo python3 deploy/install.py --bundled --check
sudo python3 deploy/install.py --bundled
python3 deploy/check.py
sudo cat /var/lib/oceanohub/admin.key
```

O último comando exibe a chave de escrita no terminal privado. Guarde-a com segurança. O serviço usa a conta oceano, o programa fica em /opt/oceanohub e os dados ficam em /var/lib/oceanohub. Uma instalação nova publica um exemplo e inicia o serviço automaticamente com o sistema.

**Alternativa com internet na VM**. Transfira o código-fonte confiável para uma pasta limpa. Na raiz dele, use os comandos acima a partir da verificação do instalador, retirando `--bundled`. O instalador detecta a arquitetura e precisa acessar nodejs.org via HTTPS. A opção manual `--offline ARQUIVO --sha256 HASH` continua disponível.

## 5. Abra o painel no computador

Mantenha o túnel correspondente aberto em outro terminal. Nenhuma regra pública para 3420 ou 8080 é necessária.

```sh
# Oracle
ssh -N -L 3420:127.0.0.1:3420 -L 8080:127.0.0.1:8080 ubuntu@HOST

# Google
gcloud compute ssh VM --zone=ZONA --tunnel-through-iap -- -N -L 3420:127.0.0.1:3420 -L 8080:127.0.0.1:8080
```

Abra o [painel](http://127.0.0.1:3420) e o [site](http://127.0.0.1:8080). Use literalmente 127.0.0.1 para o painel. Se a porta estiver ocupada no computador, encerre a demonstração local antes de abrir o túnel.

## 6. Verifique o HTTPS

### Teste local sem domínio

No mesmo ambiente em que o site responde em 127.0.0.1:8080, com o painel ativo e [Caddy 2](https://caddyserver.com/docs/install) disponível, execute `python3 deploy/local_https.py`. Para um executável fora do PATH, acrescente `--caddy CAMINHO`. O pacote offline não inclui Caddy.

A verificação inicia um proxy temporário em 127.0.0.1, redireciona http://localhost:8081 para https://localhost:8443 e confia na autoridade temporária somente no cliente do teste. Confere conteúdo e isolamento de /metrics e encerra o processo. Dispensa alterações do DNS e do arquivo hosts.

### Publicação opcional com domínio próprio

Apenas em uma VM com entrada pública planejada, instale Caddy 2 como serviço. Aponte o registro A para o IPv4 público da VM. Só use AAAA se o endereço IPv6 também chegar ao servidor. Autorize o tráfego do site em TCP 80 e 443 tanto na nuvem quanto no firewall do sistema. Continue acessando o painel por túnel.

1. Em **Domínio e HTTPS → Domínio próprio**, informe o endereço sem protocolo e copie o bloco. Você também pode usar `node hub.mjs domain www.seusite.com.br` na pasta de fontes.
2. Edite /etc/caddy/Caddyfile. Preserve outras configurações, evite blocos duplicados e encaminhe somente para 127.0.0.1:8080. Revise o site antes de expô-lo.
3. Substitua o nome de exemplo abaixo e recarregue apenas se a validação passar. O [HTTPS automático do Caddy](https://caddyserver.com/docs/automatic-https) depende de DNS e conectividade. A emissão pode levar alguns minutos.

```sh
sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy
python3 deploy/check.py --domain www.seusite.com.br
```

O diagnóstico compara os bytes do HTML. Um CDN que altere ou retenha o conteúdo pode causar divergência. Se necessário, confira também o site de uma rede externa.

## 7. Atualize ou encerre

Pare de publicar e preserve o diretório de dados em um local privado separado. Gere a nova versão e execute a instalação na pasta nova. O serviço terá uma breve interrupção. Se a nova versão falhar nas verificações, o instalador tenta restaurar o programa e a unidade systemd anteriores. Essa recuperação não desfaz alterações manuais nos dados nem cobre perda de disco. A versão manual 0.1 precisa de migração para uma VM separada.

| Sintoma | Verificação |
| --- | --- |
| Porta ocupada ou pasta de outra instalação | Confira a máquina. Não pare serviços de produção. |
| Painel inacessível | Verifique o túnel e execute `sudo systemctl status oceanohub --no-pager` e `sudo journalctl -u oceanohub -n 30`. |
| O site abre e o painel rejeita o acesso | Abra http://127.0.0.1:3420 no próprio computador e use a chave da instância correta. |
| Envio falha | Confira index.html, extensões, tamanho, nome inédito e limite de 24 versões. |
| Instalação offline incompatível | Rode `uname -m`. A saída aarch64 corresponde a arm64 e x86_64 a x64. |

Ao encerrar um laboratório em nuvem, confira discos, IPs, snapshots e faturamento. Parar a VM pode deixar recursos cobrados.
