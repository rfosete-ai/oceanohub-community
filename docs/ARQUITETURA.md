# Arquitetura da edição Community

```text
Operador via SSH → CLI → validação → release-ID/files + release.json
                                           ↓
                               troca de active.json
                                           ↓
Visitante → HTTPS opcional → 127.0.0.1:8080 → arquivo verificado
Operador  → túnel SSH     → 127.0.0.1:3420 → histórico e memória RSS
```

## Decisões e limites

- Um operador confiável em uma VM dedicada. O controle de escrita é a conta do sistema operacional. Nenhum endpoint HTTP executa comandos ou recebe arquivos.
- A CLI gera um manifesto com SHA-256 e verifica os bytes na ativação. A publicação usa diretório temporário, renomeação e um registro de ativação. A leitura verifica novamente o arquivo. Isso detecta inconsistências, mas não autentica um autor que possa modificar o manifesto.
- O processo HTTP lê o disco a cada pedido, dispensando um banco e invalidação de cache. O custo cresce com a quantidade de arquivos. A memória exibida é a do processo, não a da VM.
- Separe fontes e estado. Arquivos ocultos, links, tipos não suportados e nomes ambíguos são recusados. Não use diretórios graváveis por terceiros.
- Se uma escrita for interrompida, verifique se não há outro publicador. Preserve o estado antes de remover manualmente um writer.lock órfão. Rode list e activate com uma versão conhecida. A ativação recupera o registro pendente. Não edite active.json.
- O serviço é para sites pequenos. Não há alta disponibilidade nem troca coordenada de todos os pedidos de uma página. Use nomes versionados para recursos e teste sob carga antes de receber tráfego público.

## Como validar uma atualização

Teste publicar duas versões diferentes, reiniciar o processo, voltar para a primeira e ler o site. Confirme que o painel não responde na interface pública. Registre versão do Node, arquitetura, número de arquivos e memória em repouso e sob carga ao reportar resultados.
