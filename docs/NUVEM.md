# Uma VM pequena, duas opções de nuvem

Objetivo: hospedar o painel e um site de teste dentro das franquias. A licença do software é gratuita. Conta, região, IP, rede, excedentes e recursos já existentes afetam a fatura. Confira os links antes de criar a VM. Configure alertas de orçamento e revise o estimador. Alertas não impõem teto de gastos.

## Oracle Cloud Infrastructure

1. Na região principal da conta, procure Compute → Instances → Create instance. Escolha Ubuntu Linux ARM64 com indicação Always Free, VM.Standard.A1.Flex, 1 OCPU, 2 GB de RAM e volume de inicialização de 50 GB. Use sua chave SSH. Se não houver capacidade, aguarde ou tente outro domínio de disponibilidade. Não aceite mudança automática para modalidade paga.
2. Confira o uso agregado da conta. A [documentação OCI](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) informa 1.500 OCPU-hora, 9.000 GB-hora de memória A1 por mês e 200 GB de volumes elegíveis. Desconte VMs já existentes. Instâncias ociosas podem ser recuperadas pelo provedor.
3. Restrinja o SSH à sua origem. Não abra 3420 ou 8080. Use o pacote Node linux-arm64. Se usar VM privada, providencie acesso SSH permitido pela sua rede.

## Google Cloud Compute Engine

1. Selecione uma VM e2-micro comum, sem Spot, em us-central1, us-east1 ou us-west1, com Linux sem licença paga. Escolha 20 GB de disco **pd-standard**, não o disco balanceado padrão. Use Node linux-x64.
2. Confira as [franquias do Google Cloud](https://docs.cloud.google.com/free/docs/free-cloud-features). O tempo de uma e2-micro é compartilhado entre as regiões elegíveis. Há 30 GB-mês de disco padrão e uma franquia restrita de saída de rede. É necessária uma conta de faturamento.
3. Para o laboratório privado, escolha IPv4 externo **Nenhum**. Não adicione Cloud NAT, balanceador ou IP reservado. [IPv4 externo pode ser cobrado](https://cloud.google.com/vpc/network-pricing). Use SSH via [IAP](https://cloud.google.com/iap/docs/using-tcp-forwarding) com IAM, acesso SSH e firewall TCP 22 de 35.235.240.0/20 limitado à VM de teste. A VM sem saída para a internet precisa receber os arquivos pela estação local.
4. Com o gcloud autenticado, substitua VM e ZONA nos comandos abaixo. Transfira o arquivo do projeto e o pacote oficial do Node correspondente à arquitetura da VM, previamente validado na estação.

```sh
gcloud compute scp oceano.zip node.tar.xz VM: --zone=ZONA --tunnel-through-iap
gcloud compute ssh VM --zone=ZONA --tunnel-through-iap -- -L 3420:127.0.0.1:3420 -L 8080:127.0.0.1:8080
```

Na Oracle com SSH direto, use `scp oceano.zip node.tar.xz ubuntu@HOST:` e `ssh -L 3420:127.0.0.1:3420 -L 8080:127.0.0.1:8080 ubuntu@HOST`.

## Instalar na VM (Ubuntu com systemd e Python 3)

Use uma VM nova. Gere oceano.zip com `git archive --format=zip -o oceano.zip HEAD` na raiz do repositório Community. Baixe o [Node 24 LTS](https://nodejs.org/dist/latest-v24.x/) linux-arm64 ou linux-x64 em tar.xz, compare o SHA-256 com o manifesto oficial e renomeie o arquivo para node.tar.xz. Na VM, confira `uname -m` antes de instalar. Não substitua um Node existente em servidor compartilhado.

```sh
set -eu
mkdir -p ~/oceano-src ~/node-dist
python3 -m zipfile -e oceano.zip ~/oceano-src
tar -xJf node.tar.xz -C ~/node-dist --strip-components=1
sudo install -m 0755 ~/node-dist/bin/node /usr/local/bin/node
cd ~/oceano-src
/usr/local/bin/node --test
sudo useradd --system --user-group --home-dir /var/lib/oceanohub --shell /usr/sbin/nologin oceano
sudo install -d -m 0755 /opt/oceanohub
sudo cp -R src hub.mjs /opt/oceanohub/
sudo install -d -m 0700 -o oceano -g oceano /var/lib/oceanohub
sudo cp -R example /var/lib/oceanohub-example
sudo chown -R oceano:oceano /var/lib/oceanohub-example
sudo chmod -R go-w /var/lib/oceanohub-example
sudo install -m 0644 deploy/oceanohub.service /etc/systemd/system/oceanohub.service
cd /opt/oceanohub
sudo -u oceano env OCEANO_HOME=/var/lib/oceanohub /usr/local/bin/node hub.mjs publish v1 /var/lib/oceanohub-example
sudo systemctl daemon-reload
sudo systemctl enable --now oceanohub
sudo systemctl status oceanohub --no-pager
```

Com o túnel aberto, confira http://127.0.0.1:3420/health e http://127.0.0.1:8080 na estação. Para publicar outra versão, repita o comando publish com outro ID e uma pasta pública de propriedade de oceano, fora do diretório de estado. Para restaurar, use `sudo -u oceano env OCEANO_HOME=/var/lib/oceanohub /usr/local/bin/node /opt/oceanohub/hub.mjs activate v1`.

## Publicação opcional na internet

Se o custo de rede for aceitável e houver DNS e conectividade pública, instale [Caddy](https://caddyserver.com/docs/install), ajuste o domínio de deploy/Caddyfile e encaminhe somente o site. Libere 80/443 no firewall da VM e na nuvem. Não exponha o painel. Valide o HTTPS antes de compartilhar a URL.

## Encerrar o laboratório

Preserve o estado em local privado, desligue o serviço e exclua a VM de teste quando terminar. Confira também discos, IPs reservados, snapshots e faturamento. Parar a VM pode deixar recursos cobrados.
