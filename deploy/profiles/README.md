# Perfis de VM · VM profiles

[Guia em português](../../docs/NUVEM.md) · [English guide](../../docs/cloud/en.md) · [All languages](../../docs/cloud/README.md) · [Planejador / Planner](../../docs/cloud/planejador.html)

**Os dois perfis começam sem IP público.** São arquivos de entrada opcionais para quem prefere as ferramentas de linha de comando. Use o console **ou** a CLI uma única vez. Se já criou a VM, siga para [instalar o programa](../../docs/NUVEM.md#instalar). O resumo do planejador serve para conferência manual. Somente os arquivos abaixo têm o formato das ferramentas dos provedores.

**Both profiles start without a public IP.** Choose the console or the CLI once. Already created a VM? Skip to [installation](../../docs/cloud/en.md). The planner exports a checklist for manual review. These two separate files use the providers’ CLI formats.

| Perfil / Profile | CPU · RAM | Disco / Disk | Acesso / Access |
| --- | --- | --- | --- |
| [Google E2](google-e2.json) | e2-micro · x86-64 | 20 GB pd-standard | IAP · TCP 22 |
| [Oracle A1](oracle-a1.json) | Arm · 1 OCPU · 2 GB | 50 GB | SSH · rede privada / private network |

> **Custo** — abrir os JSON não gera despesas. Os comandos nos blocos recolhidos **criam uma VM real e podem gerar cobranças**. Não são simulações. Confira a franquia, o que já existe, os preços, a imagem, a rede e as permissões antes de executar. Não habilite PAYG para tentar forçar uma vaga. Alertas de orçamento podem chegar depois do consumo.
>
> **Costs** — viewing the JSON is free. Commands in the collapsed sections **create a real VM and may incur charges**. Review quotas, existing usage, prices, images, network and permissions first. PAYG cannot guarantee capacity. Budget alerts may lag behind usage.

## Google Cloud

O perfil usa Ubuntu 24.04 LTS sem licença Pro, uma VM padrão sem conta de serviço, IPv4 externo ou GPU. Escolha uma zona de `us-central1`, `us-east1` ou `us-west1`. O exemplo usa `us-central1-a`. Confira se a sub-rede da mesma região não usa NAT tarifado. A tag `oceanohub-iap` **não cria regras**. Antes de executar, configure o [IAP e o acesso SSH](../../docs/NUVEM.md#google-cloud), permitindo TCP 22 somente de `35.235.240.0/20` nessa tag. Revise outras regras mais amplas. Nenhuma porta do OceanoHub deve ser pública.

The profile uses Ubuntu 24.04 LTS, standard provisioning and no external address, service account or GPU. Use an eligible zone in `us-central1`, `us-east1` or `us-west1`. Check for billable NAT on the subnet in the same region. Set up [IAP and SSH](https://docs.cloud.google.com/iap/docs/using-tcp-forwarding) first. Restrict TCP 22 to `35.235.240.0/20` for the `oceanohub-iap` tag. The tag creates no firewall rules. Check for wider access elsewhere.

[Free Tier](https://docs.cloud.google.com/free/docs/free-cloud-features) · [Flags file](https://docs.cloud.google.com/sdk/gcloud/reference/topic/flags-file) · [gcloud compute instances create](https://docs.cloud.google.com/sdk/gcloud/reference/compute/instances/create)

<details>
<summary>Criação opcional com gcloud · Optional paid-resource creation with gcloud</summary>

Na raiz do projeto atual, substitua `PROJECT_ID` e `SUBNET` pelo ID do projeto e o nome da sub-rede existente. Verifique a conta ativa com `gcloud auth list`. Confira no console se a VM `oceanohub` já existe. Não repita o comando após uma falha de conexão sem conferir o resultado.

From the current project root, replace `PROJECT_ID` and `SUBNET` with your project ID and existing subnet name. Check the active account with `gcloud auth list`. Check whether `oceanohub` already exists before creating it or retrying after a timeout.

```sh
gcloud compute instances create oceanohub --project=PROJECT_ID --zone=us-central1-a --subnet=SUBNET --flags-file=deploy/profiles/google-e2.json
```

</details>

## Oracle Cloud

O perfil escolhe `VM.Standard.A1.Flex` com 1 OCPU, 2 GB de RAM, 50 GB de inicialização e seleção automática do domínio de falha. Para usar o limite maior, edite uma cópia local do JSON para 2 OCPUs e 12 GB **só se houver folga no mês e na conta**. Confira o consumo agregando as outras A1 e todos os volumes de inicialização e de bloco na região principal. A franquia de 200 GB é compartilhada.

**Este perfil exige que já exista uma rota privada para SSH.** Sem esse acesso, prefira o [procedimento no console](../../docs/NUVEM.md#oracle-cloud) e verifique o custo de um IP público antes de criar a VM. Não contrate um NAT ou outro serviço apenas para utilizar o exemplo. A imagem deve ser Ubuntu 24.04 LTS para Arm compatível com a A1 e com a franquia.

The profile sets `VM.Standard.A1.Flex` to 1 OCPU, 2 GB RAM and a 50 GB boot volume. It leaves fault domain selection automatic. Only choose 2 OCPUs and 12 GB in a local copy if you have enough shared allowance. Boot and block volumes share 200 GB in the home region. **An existing private SSH route is required.** Without one, use the [console guide](../../docs/cloud/en.md#oracle-cloud) and check public IP costs first. Use an eligible Ubuntu 24.04 LTS Arm image.

[Always Free](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [OCI CLI](https://docs.oracle.com/en-us/iaas/tools/oci-cli/latest/oci_cli_docs/cmdref/compute/instance/launch.html) · [Pay As You Go](https://www.oracle.com/cloud/free/faq/)

<details>
<summary>Criação opcional com OCI CLI · Optional paid-resource creation with OCI CLI</summary>

Na raiz do projeto atual, substitua os marcadores abaixo. A região principal, o domínio, a sub-rede e a imagem devem corresponder. Verifique a identidade configurada na CLI. Use uma sub-rede que restrinja SSH à sua origem autorizada. Informe apenas o arquivo da chave **pública**. O campo de nome na Oracle não impede duplicatas.

From the current project root, replace all placeholders. Use the configured account's home region and a matching availability domain, subnet and image. Restrict SSH to the authorized source. Use the **public** key file. Display names in Oracle do not prevent duplicates.

| Marcador / Placeholder | Valor / Value |
| --- | --- |
| `HOME_REGION` | Região principal / home region |
| `AD_NAME` | Domínio de disponibilidade da conta / availability domain name |
| `COMPARTMENT_OCID` | OCID do compartimento / compartment OCID |
| `SUBNET_OCID` | OCID da sub-rede / subnet OCID |
| `IMAGE_OCID` | OCID da imagem Ubuntu Arm / Ubuntu Arm image OCID |
| `PUBLIC_KEY.pub` | Caminho da chave pública SSH / public SSH key path |

```sh
oci compute instance launch --region HOME_REGION --availability-domain "AD_NAME" --compartment-id COMPARTMENT_OCID --subnet-id SUBNET_OCID --image-id IMAGE_OCID --ssh-authorized-keys-file "PUBLIC_KEY.pub" --display-name oceanohub --from-json file://deploy/profiles/oracle-a1.json
```

</details>

## Validação local · Local validation

O Google Cloud CLI 596.0.2 leu as opções de criação, cópia e túnel. A OCI CLI 3.99.1 interpretou o JSON como uma A1 com 1 OCPU, 2 GB de memória, 50 GB de disco e sem IP público. Os testes pararam após a leitura dos parâmetros, sem usar uma conta de nuvem. As permissões, a capacidade da região, o acesso à rede e a cobrança dependem da conta real.

Google Cloud CLI 596.0.2 parsed the instance, copy and SSH arguments. OCI CLI 3.99.1 read the selected A1 shape, disk and private IP settings. These were offline argument checks only. Check account permissions, availability, connectivity and pricing before deployment.

## Depois da criação · After creation

Use o IP privado da Oracle como `HOST` pela rede privada. No Google, use o túnel IAP. Prepare o pacote offline correspondente no computador. **Mantenha 3420 e 8080 privados**. Para visitantes, [planeje DNS, HTTPS e o custo da rota pública](../../docs/NUVEM.md#site-publico). Ao encerrar o projeto, confira volumes, endereços e cobranças residuais.

Use Oracle’s private IP as `HOST` over your existing private network, or the Google IAP tunnel. Prepare the matching offline bundle on your computer. **Keep 3420 and 8080 private**. For visitors, [plan DNS, HTTPS and public connectivity costs](../../docs/cloud/en.md#https). Check for leftover disks, IPs and charges when done.
