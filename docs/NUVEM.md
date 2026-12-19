# Uma VM pequena, duas opções de nuvem

Objetivo: hospedar o painel e um site de teste dentro das franquias. A licença do software é gratuita. Conta, região, IP, rede, excedentes e recursos já existentes afetam a fatura. Confira os links antes de criar a VM. Configure alertas de orçamento e revise o estimador. Alertas não impõem teto de gastos.

## Oracle Cloud Infrastructure

1. Na região principal da conta, procure Compute → Instances → Create instance. Escolha Ubuntu 24.04 ARM64 com indicação Always Free, VM.Standard.A1.Flex, 1 OCPU, 2 GB de RAM e volume de inicialização de 50 GB. Use sua chave SSH. Se não houver capacidade, aguarde ou tente outro domínio de disponibilidade. Não aceite mudança automática para modalidade paga.
2. Confira o uso agregado da conta. A [documentação OCI](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) detalha as franquias de memória, CPU e volumes. Desconte VMs já existentes. Instâncias ociosas podem ser recuperadas pelo provedor.
3. Restrinja o SSH à sua origem. Não abra 3420 ou 8080. Use o pacote Node linux-arm64. Se usar VM privada, providencie acesso SSH permitido pela sua rede.

## Google Cloud Compute Engine

1. Selecione uma VM e2-micro comum, sem Spot, em us-central1, us-east1 ou us-west1, com Ubuntu 24.04 sem licença paga. Escolha 20 GB de disco **pd-standard**, não o disco balanceado padrão. Use Node linux-x64.
2. Confira as [franquias do Google Cloud](https://docs.cloud.google.com/free/docs/free-cloud-features). O tempo de uma e2-micro é compartilhado entre as regiões elegíveis. Há 30 GB-mês de disco padrão e uma franquia restrita de saída de rede. É necessária uma conta de faturamento.
3. Para o laboratório privado, escolha IPv4 externo **Nenhum**. Não adicione Cloud NAT, balanceador ou IP reservado. [IPv4 externo pode ser cobrado](https://cloud.google.com/vpc/network-pricing). Use SSH via [IAP](https://cloud.google.com/iap/docs/using-tcp-forwarding) com IAM, acesso SSH e firewall TCP 22 de 35.235.240.0/20 limitado à VM de teste. A VM sem saída para a internet precisa receber os arquivos pela estação local.

## Transferir o projeto

Use o pacote oceanohub-community-0.2.0.tar.gz. Se você clonou pelo Git, gere o mesmo arquivo com `git archive --format=tar.gz --prefix=oceanohub-community/ -o ../oceanohub-community-0.2.0.tar.gz HEAD`. Execute os comandos de transferência no computador, na pasta do pacote. Substitua HOST, VM e ZONA pelos dados da máquina.

**Oracle com chave SSH configurada e saída para internet**

```sh
scp oceanohub-community-0.2.0.tar.gz ubuntu@HOST:~/
ssh ubuntu@HOST
```

**Google com IAP e sem internet na VM**

Na estação, baixe o arquivo linux-x64.tar.xz do [Node 24 oficial](https://nodejs.org/dist/latest-v24.x/) e confira o SHA-256 da linha correspondente em SHASUMS256.txt. No PowerShell, use `Get-FileHash NOME_DO_ARQUIVO`. Substitua VERSAO pela versão completa, por exemplo 24.x.y com números reais. Mantenha o nome original do pacote.

```sh
gcloud compute scp oceanohub-community-0.2.0.tar.gz node-vVERSAO-linux-x64.tar.xz VM:~/ --zone=ZONA --tunnel-through-iap
gcloud compute ssh VM --zone=ZONA --tunnel-through-iap
```

## Instalar dentro da VM

Execute em uma pasta limpa e com um pacote de origem confiável. A verificação inicial confere plataforma, comandos e arquivos.

```sh
tar -xzf oceanohub-community-0.2.0.tar.gz
cd oceanohub-community
sudo python3 deploy/install.py --check
```

Escolha **um** dos comandos. Com saída HTTPS para nodejs.org, use o primeiro. Sem internet, informe o caminho e o hash oficial no segundo. Para Oracle ARM offline, troque x64 por arm64 e transfira o binário correspondente.

```sh
sudo python3 deploy/install.py
# ou
sudo python3 deploy/install.py --offline ../node-vVERSAO-linux-x64.tar.xz --sha256 HASH_OFICIAL
```

O instalador cria a conta de serviço oceano, coloca a aplicação em /opt/oceanohub e grava dados e chave em /var/lib/oceanohub. Na primeira instalação publica um exemplo. O serviço inicia com a VM. Confira com `sudo systemctl status oceanohub --no-pager`. Leia a chave com `sudo cat /var/lib/oceanohub/admin.key` e guarde-a em local privado.

## Abrir no computador

Em outro terminal local, mantenha aberto o túnel do provedor escolhido.

```sh
# Oracle
ssh -N -L 3420:127.0.0.1:3420 -L 8080:127.0.0.1:8080 ubuntu@HOST
# Google
gcloud compute ssh VM --zone=ZONA --tunnel-through-iap -- -N -L 3420:127.0.0.1:3420 -L 8080:127.0.0.1:8080
```

Acesse [painel](http://127.0.0.1:3420) e [site](http://127.0.0.1:8080). Use o endereço literal 127.0.0.1. Se a porta local estiver ocupada, encerre o outro painel antes de abrir o túnel. Em caso de falha, confira `sudo journalctl -u oceanohub -n 30` na VM.

## Domínio e HTTPS opcionais

Um laboratório privado via IAP funciona sem domínio. Para acesso público, avalie o custo da conexão pública. Aponte o registro A do domínio para o IPv4 público da VM. Libere TCP 80 e 443 na rede e no firewall do sistema. Instale [Caddy](https://caddyserver.com/docs/install) e adapte deploy/Caddyfile com seu domínio. Em servidor novo, configure esse bloco em /etc/caddy/Caddyfile, preservando outros sites. Encaminhe apenas para 127.0.0.1:8080.

```sh
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

Verifique o certificado no navegador e confirme que o domínio mostra somente o site. Mantenha 3420 e 8080 fechadas para a internet.

## Atualização e custos

Em instalações feitas por este instalador, interrompa as publicações, preserve o diretório de dados em ambiente privado e repita a instalação a partir de uma pasta nova. Há uma breve interrupção. O instalador mantém a chave e o histórico. Para recuperar o código anterior, execute o instalador daquele pacote compatível. A instalação manual 0.1 não é substituída automaticamente. Use uma VM separada e republique a pasta pública pelo painel.

Ao encerrar o laboratório confira discos, IPs, snapshots e faturamento. Parar a VM pode deixar recursos cobrados.
