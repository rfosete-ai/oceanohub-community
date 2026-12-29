# OceanoHub Community · Lite · 0.6.0

**WordPress** · [Compilar e preparar a prévia de `main`](docs/WORDPRESS.md) · [Build and prepare the source preview](docs/WORDPRESS.md#english). Os pacotes 0.6.0 abaixo oferecem a hospedagem estática. The 0.6.0 downloads below offer static hosting.

[Português](#português) · [English](#english) · [40 languages](https://github.com/rfosete-ai/oceanohub-community/tree/v0.6.0/docs/cloud) · [OceanoHub](https://oceanohub.com/)

## Português

Esta é a edição gratuita e aberta do OceanoHub. O software publicado neste projeto tem licença MIT. O sistema completo permanece privado. Consulte os custos do provedor antes de criar uma VM.

Confira o arquivo recebido com o [SHA256SUMS da versão](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/SHA256SUMS). Extraia em uma pasta vazia. Para atualizar uma instalação existente, preserve os dados em uma pasta privada separada e pare de publicar durante a troca.

### Windows x64

Na pasta extraída, abra o PowerShell. Rode `.\oceanohub.exe demo`. Abra [o painel](http://127.0.0.1:3420) e [o exemplo](http://127.0.0.1:8080). A chave de demonstração fica em `.oceano-demo\admin.key`. Use Ctrl+C para encerrar.

Para manter o site separado da demonstração, defina `$env:OCEANO_HOME = "$HOME\OceanoHub-Data"` em cada sessão. Execute `.\oceanohub.exe init` apenas na primeira vez. Nas próximas, use `.\oceanohub.exe check` e `.\oceanohub.exe serve`. Se já usa a 0.4.0, aponte essa variável para a pasta anterior de dados. Mantenha essa pasta fora da pasta de arquivos que pretende publicar.

### Linux x64 e ARM64

Para experimentar sem sudo, na pasta extraída execute `./bin/oceanohub demo`. Em uma VM dedicada com Ubuntu 24.04 e systemd, use ARM64 para Oracle A1 ou x64 para Google e2-micro. Pare qualquer demonstração antes de instalar.

```sh
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

O instalador usa o programa incluído e guarda o estado em `/var/lib/oceanohub`. Em uma atualização da edição Community, rode o mesmo bloco na pasta nova. Use o [guia de acesso](https://github.com/rfosete-ai/oceanohub-community/blob/v0.6.0/docs/NUVEM.md) para abrir o painel por túnel SSH e consultar a chave. Mantenha 3420 e 8080 privadas. Para um domínio público, configure o proxy somente para o site na porta 8080. Nunca compartilhe a chave ou coloque a pasta de dados no Git.

## English

This is the free, MIT-licensed Lite edition of [OceanoHub](https://oceanohub.com/). The full edition is private. Check provider charges before provisioning anything.

Verify the package against the [release SHA256SUMS](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.6.0/SHA256SUMS) and unpack into an empty folder. Keep your private data directory separate from the binary and from files for publication. During upgrades keep the data safe and stop publishing until verification finishes.

**Windows x64** — Open PowerShell in the extracted directory and run `.\oceanohub.exe demo`. **Linux x64 or ARM64** — Run `./bin/oceanohub demo` as a regular user. Visit the [dashboard](http://127.0.0.1:3420) and [sample site](http://127.0.0.1:8080). The demo key is in `.oceano-demo/admin.key`. Stop with Ctrl+C.

For a persistent standalone site, set `OCEANO_HOME` to the same absolute data directory every time. Run `init` once on a fresh installation. Use `check`, then `serve` on subsequent starts, including a 0.4.0 data directory. Keep `admin.key` private.

**Ubuntu 24.04 VM** — Choose ARM64 for Oracle A1 or x64 for Google e2-micro. Stop the demo. Run the three Linux commands above from the unpacked directory for a fresh installation or a Community service upgrade. Data lives in `/var/lib/oceanohub`. Follow the [SSH instructions](https://github.com/rfosete-ai/oceanohub-community/blob/v0.6.0/docs/cloud/en.md) and keep both loopback ports private. Only proxy the site on port 8080.
