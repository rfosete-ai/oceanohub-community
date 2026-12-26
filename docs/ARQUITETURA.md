# Arquitetura da edição Community

```text
Operador via SSH → CLI ou painel → validação → release-ID/files + release.json
                                           ↓
                               troca de active.json
                                           ↓
Visitante → HTTPS opcional → 127.0.0.1:8080 → arquivo verificado
Operador  → túnel SSH     → 127.0.0.1:3420 → histórico, métricas e publicação
```

## Decisões e limites

- Um operador confiável em uma VM dedicada. A CLI usa permissões do sistema. O painel exige Host local, origem exata e chave para gravar em /change. Apenas upload de pasta, ativação e remoção são aceitos. A porta pública do site aceita GET e HEAD.
- A CLI gera um manifesto com SHA-256 e verifica os bytes na ativação. A publicação usa diretório temporário, renomeação e um registro de ativação. A leitura verifica novamente o arquivo. Isso detecta inconsistências, mas não autentica um autor que possa modificar o manifesto.
- O processo HTTP lê o disco a cada pedido, dispensando um banco e invalidação de cache. O custo cresce com a quantidade de arquivos. O painel consulta /metrics a cada cinco segundos. CPU, RAM e disco representam o sistema. RSS e tempo ativo representam o processo Node.
- Separe fontes e estado. Arquivos ocultos, links, tipos não suportados e nomes ambíguos são recusados. Não use diretórios graváveis por terceiros.
- Se uma escrita for interrompida, verifique se não há outro publicador. Preserve o estado antes de remover manualmente um writer.lock órfão. Rode list e activate com uma versão conhecida. A ativação recupera o registro pendente. Não edite active.json.
- O serviço é para sites pequenos. Não há alta disponibilidade nem troca coordenada de todos os pedidos de uma página. Use nomes versionados para recursos e teste sob carga antes de receber tráfego público.

## Instalação e dados

| Área | Onde fica | O que muda |
| --- | --- | --- |
| Programa instalado | `/opt/oceanohub` | Node e código da edição Community são substituídos em uma atualização |
| Dados na VM | `/var/lib/oceanohub` | Chave, manifestos, versões e ponteiro ativo permanecem entre atualizações |
| Serviço | `/etc/systemd/system/oceanohub.service` | Executa como `oceano`, com limite de memória de 256 MiB |
| CLI no computador | `OCEANO_HOME` ou `.oceano` | Dados da instância administrada pelo terminal |
| Demonstração | `.oceano-demo` | Dados independentes, criados ao executar `node hub.mjs demo` |

O instalador guarda o programa e a unidade anteriores durante a troca. Antes de concluir, verifica o estado do serviço e as respostas HTTP do painel e do site. Se a atualização falhar, tenta restaurar os dois componentes e repete as verificações. Mantenha uma cópia independente dos dados antes de atualizar uma instalação em uso.

## Conexões

| Porta | Uso | Acesso |
| --- | --- | --- |
| 3420 | Painel, histórico e métricas | 127.0.0.1, via túnel SSH em uma VM |
| 8080 | Conteúdo estático | 127.0.0.1, via proxy para acesso externo |
| 8081 e 8443 | Redirecionamento HTTP e HTTPS de teste | Apenas durante `local_https.py`, em loopback |
| 80 e 443 | Site com domínio real | Opcionais, no Caddy instalado e configurado pelo operador |

O formulário de domínio e `node hub.mjs domain` usam o mesmo gerador de Caddyfile. Ele só produz texto. O DNS, o certificado do domínio real e as regras de rede são geridos fora do painel.

## Idioma e planejador

O painel privado usa `Accept-Language` para a primeira resposta e `navigator.languages` para acompanhar as preferências do navegador. O módulo `src/language.mjs` seleciona um catálogo permitido de `locales/`. Quando não há correspondência, usa inglês. A direção muda junto com o idioma. Os erros de gravação usam códigos para traduzir a mensagem sem expor detalhes do servidor.

Ao mudar o idioma, apenas o código da preferência é salvo em `oceanohub.language.v1` no navegador. A opção automática remove essa chave. Na falta de armazenamento persistente, a preferência pode durar uma sessão ou somente a página atual.

O caminho `/planner` no painel compartilha a origem do painel. O HTML também funciona aberto do disco e contém todo o código de cálculo e os textos de que precisa. O gerador `tools/build-planner.mjs` calcula o hash do script para a política de segurança da página. O site publicado pelo usuário continua isolado das rotas internas do painel.

## Como validar uma atualização

Teste publicar duas versões diferentes, reiniciar o processo, voltar para a primeira e ler o site. Confirme que o painel não responde na interface pública. Registre versão do Node, arquitetura, número de arquivos e memória em repouso e sob carga ao reportar resultados.
