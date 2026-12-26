# Como contribuir

O primeiro passo é reproduzir o comportamento com a pasta `example` ou outra pasta sem dados privados. Relatos e contribuições em português ou inglês são bem-vindos.

## Antes de alterar o código

- Leia a [arquitetura](docs/ARQUITETURA.md) e os limites da edição Community.
- Para uma falha comum, descreva os passos, resultado esperado e observado, versão do Node, arquitetura e sistema. Para falhas de segurança, use o [canal privado](SECURITY.md).
- Prefira uma alteração pequena por pull request. Se o formato em disco mudar, explique como migrar e como voltar à versão anterior.

## Verifique a mudança

Com Node.js 22.17+ ou 24 e Python 3.10+, execute na raiz do repositório.

```sh
node --test
python3 tools/test_deploy.py
```

Veja a [matriz de testes](docs/TESTES.md) para conferir o navegador, o instalador e o HTTPS. Use uma VM descartável para testes com systemd. Não execute o instalador no servidor de produção para validar uma contribuição.

Inclua um teste de regressão para a falha corrigida. Ao alterar a interface, confira telas pequenas e teclado. Revise as imagens antes do envio e exclua chaves, logs, arquivos de instalação, diretórios de dados e informações de clientes.

## Ideias para começar

- Testar a navegação por teclado e descrever qual controle precisou de mouse.
- Verificar a instalação em uma VM pequena e registrar recursos, versão do sistema e passos para reprodução.
- Melhorar um trecho de documentação usando os passos que você executou.

O mantenedor revisa alterações e registra as mudanças aprovadas em [CHANGELOG.md](CHANGELOG.md). As contribuições seguem a [licença MIT](LICENSE).
