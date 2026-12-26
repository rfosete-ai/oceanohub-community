# Como verificar a edição 0.4.0

[Voltar ao início](../README.md) · [Galeria](GALERIA.md) · [Instalação](NUVEM.md)

## Validação da versão 0.4.0

No Windows 11 rodamos as suítes de Node.js e Python e os testes de interface no Chrome com perfil temporário e isolamento do navegador ativado. Conferimos as 41 opções de 40 idiomas, incluindo chinês simplificado e tradicional. A verificação cobre troca manual, detecção automática, escrita da direita para a esquerda, telas estreitas, persistência entre abas, armazenamento bloqueado, uso offline, limites dos dois provedores e exportação do JSON.

As verificações comparam os textos da interface com os catálogos e os guias. Contribuições de falantes nativos são bem-vindas para aprimorar a redação. As estimativas do planejador usam dados de exemplo, sem criar recursos na nuvem.

## Laboratório anterior da versão 0.3.0

O laboratório usou duas máquinas virtuais locais emuladas com QEMU. Cada uma recebeu uma imagem Ubuntu Server minimal 24.04.5 LTS, uma CPU virtual, disco virtual de 6 GiB, um pacote offline do OceanoHub com Node.js 24.24.0 e o Caddy 2.11.9.

| Verificação | ARM64 · 2 GiB de RAM | x86-64 · 1 GiB de RAM |
| --- | --- | --- |
| Conferência do pacote, instalação e inicialização pelo systemd | Passou | Passou |
| Painel, métricas e isolamento das rotas administrativas | Passou | Passou |
| Chave, rejeição de arquivos privados e publicação de um site | Passou | Passou |
| Ativação de uma versão anterior e remoção de uma inativa | Passou | Passou |
| Redirecionamento, certificado local e igualdade do HTML em HTTPS | Passou | Passou |
| Reinstalação preservando chave e conteúdo ativo | Passou | Passou |
| Recuperação do serviço após simular falha do novo painel | Passou | Passou |
| Atualização da edição 0.2.0 para a 0.3.0 preservando a chave e o site | Passou | Não executada |

As máquinas simulam as arquiteturas e os limites de memória indicados no guia. A validação em contas reais da Oracle e do Google, a emissão de certificado público, a capacidade sob carga e os custos de cada provedor permanecem em aberto. As capturas da galeria usam indicadores ilustrativos.

## Código e instalador

Na pasta do projeto, com Node.js 22.17+ ou 24 e Python 3.10+, rode os comandos abaixo. No Windows, use `py` se necessário.

```sh
node --test
python3 tools/test_deploy.py
```

Os testes usam pastas temporárias. A suíte Python simula operações privilegiadas e inclui uma atualização que falha de propósito. O resultado final esperado é `OK`. A suíte Node verifica publicação, acesso ao painel, restauração, integridade, limites e reabertura da demonstração.

## Navegador

O teste opcional usa o pacote `playwright` disponível no ambiente de desenvolvimento e um navegador Chromium já instalado. O servidor de demonstração usa uma porta efêmera, um perfil descartável e uma chave temporária. Os testes foram executados no Windows 11 com Chrome nas larguras de 320, 390, 768, 1.024 e 1.320 pixels.

```sh
export OCEANO_BROWSER=/caminho/do/navegador
node tools/verify-ui.cjs
node tools/verify-languages.cjs
```

No PowerShell, use o caminho do seu executável.

```powershell
$env:OCEANO_BROWSER = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
node tools/verify-ui.cjs
node tools/verify-languages.cjs
```

A execução normal consulta as métricas do processo local. Acrescente `--screenshots` a `node tools/verify-ui.cjs` somente para atualizar as imagens em `docs/` com dados de exemplo. O script valida que o campo da chave está vazio antes de salvar as imagens.

## Serviço e HTTPS

1. Prepare uma VM **descartável**, siga o [guia](NUVEM.md) e execute `python3 deploy/check.py`. Verifique se o serviço está ativo e guarde o SHA-256 exibido para comparação.
2. Publique uma pasta de exemplo diferente, volte à versão inicial e reative a nova versão. Verifique se o HTML servido acompanha cada mudança.
3. Execute `python3 deploy/local_https.py` com o Caddy disponível. Confira o redirecionamento para `https://localhost:8443`, a validade do certificado local, a igualdade do HTML e o isolamento das métricas. O processo temporário é encerrado ao final.
4. Reinstale o pacote e confirme a versão ativa, o conteúdo e a validade da chave existente. A chave jamais deve aparecer em um relatório.
5. Para reproduzir a recuperação, use somente a VM descartável. Em **outra cópia** do pacote extraído, faça a renderização de `src/panel.mjs` lançar uma exceção. Atualize a partir dessa cópia. O comando deve falhar e o serviço anterior voltar a responder. Verifique novamente o programa instalado, o HTML e a chave. Não modifique a pasta ativa para simular a falha.

O [fluxo de integração contínua](../.github/workflows/test.yml) testa a CLI em Windows e Linux e a reinstalação em Ubuntu x86-64. A verificação das duas arquiteturas com HTTPS acontece separadamente.
