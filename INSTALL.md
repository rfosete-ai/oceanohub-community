# OceanoHub Community · Lite · 0.7.0

[Comece aqui · Start here](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/oceanohub-start.html) · [WordPress e WooCommerce](docs/WORDPRESS.md) · [WordPress guide](docs/WORDPRESS.md#english) · [Arquivos / Files / SFTP](docs/FILES.md)

[Português](#português) · [English](#english) · [40 languages](https://github.com/rfosete-ai/oceanohub-community/tree/v0.7.0/docs/cloud) · [OceanoHub](https://oceanohub.com/)

## Português

Esta é a edição gratuita e aberta do OceanoHub. O software publicado neste projeto tem licença MIT. O sistema completo permanece privado. Consulte os custos do provedor antes de criar uma VM.

Confira o arquivo recebido com o [SHA256SUMS da versão](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/SHA256SUMS). Extraia em uma pasta vazia. Para atualizar uma instalação existente, preserve os dados em uma pasta privada separada e pare de publicar durante a troca.

### Quero experimentar um blog ou uma loja

Baixe o guia **Comece aqui** e abra o HTML no navegador. No ZIP do Windows é o arquivo `Start.html`. Escolha **Site**, **Blog** ou **Loja** e clique em **Testar grátis**. O WordPress Playground abre uma sessão temporária no navegador. Use dados fictícios e exporte antes de recarregar ou fechar. Para administrar o site de verdade, escolha **Usar meu servidor** e siga o [passo a passo](docs/WORDPRESS.md). A primeira configuração de servidor exige acesso por SSH.

### Windows x64

Extraia o ZIP e abra `oceanohub.exe` com dois cliques para testar o painel e o editor de páginas. O navegador abre em um endereço local com porta livre. Deixe a janela do programa aberta. Confira o caminho da chave na janela. Em **Arquivos**, abra o site de exemplo e crie uma página com título e descrição. Guarde a chave fora de pastas públicas. A demonstração usa `.oceano-demo` ao lado do executável. Feche a demonstração antes de iniciar outra.

Para usar as portas fixas, abra o PowerShell na pasta extraída e rode `.\oceanohub.exe demo`. Abra [o painel](http://127.0.0.1:3420) e [o exemplo](http://127.0.0.1:8080). A chave de demonstração fica em `.oceano-demo\admin.key`. Use Ctrl+C para encerrar.

Para manter o site separado da demonstração, defina `$env:OCEANO_HOME = "$HOME\OceanoHub-Data"` em cada sessão. Execute `.\oceanohub.exe init` apenas na primeira vez. Nas próximas, use `.\oceanohub.exe check` e `.\oceanohub.exe serve`. Se já usa a 0.4.0, aponte essa variável para a pasta anterior de dados. Mantenha essa pasta fora da pasta de arquivos que pretende publicar.

### Linux x64 e ARM64

Para experimentar sem sudo, na pasta extraída execute `./bin/oceanohub demo`. Em uma VM dedicada com Ubuntu 24.04 e systemd, use ARM64 para Oracle A1 ou x64 para Google e2-micro. Pare qualquer demonstração antes de instalar.

```sh
sudo python3 deploy/install.py --bundled --check &&
sudo python3 deploy/install.py --bundled &&
python3 deploy/check.py
```

O instalador usa o programa incluído e guarda o estado em `/var/lib/oceanohub`. Em uma atualização da edição Community, rode o mesmo bloco na pasta nova. Use o [guia de acesso](https://github.com/rfosete-ai/oceanohub-community/blob/v0.7.0/docs/NUVEM.md) para abrir o painel por túnel SSH e consultar a chave. Mantenha 3420 e 8080 privadas. Para o domínio do site estático, encaminhe somente a porta 8080. O WordPress usa um endereço separado com PHP-FPM. Nunca compartilhe a chave ou coloque a pasta de dados no Git.

## English

This is the free, MIT-licensed Lite edition of [OceanoHub](https://oceanohub.com/). The full edition is private. Check provider charges before provisioning anything.

Verify the package against the [release SHA256SUMS](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.0/SHA256SUMS) and unpack into an empty folder. Keep your private data directory separate from the binary and from files for publication. During upgrades keep the data safe and stop publishing until verification finishes.

**Try a blog or store.** Open the downloaded **Start here** guide or `Start.html` in the Windows ZIP. Choose **Website**, **Blog** or **Store**, then **Try for free**. WordPress Playground is temporary. Use sample data and export before closing or refreshing. To run your actual site, choose **Use my server** and read the [setup guide](docs/WORDPRESS.md#english). The first server setup requires SSH.

**Windows x64** — Unzip the package and double-click `oceanohub.exe`. Your browser opens the local dashboard on a free port. Keep the console open and find the key path there. Use **Files** to edit the sample page. Data stays in `.oceano-demo` next to the executable. Close this demo before trying the fixed ports.

**Fixed ports** — Open PowerShell in the extracted directory and run `.\oceanohub.exe demo`. **Linux x64 or ARM64** — Run `./bin/oceanohub demo` as a regular user. Visit the [dashboard](http://127.0.0.1:3420) and [sample site](http://127.0.0.1:8080). The demo key is in `.oceano-demo/admin.key`. Stop with Ctrl+C.

For a persistent standalone site, set `OCEANO_HOME` to the same absolute data directory every time. Run `init` once on a fresh installation. Use `check`, then `serve` on subsequent starts, including a 0.4.0 data directory. Keep `admin.key` private.

**Ubuntu 24.04 VM** — Choose ARM64 for Oracle A1 or x64 for Google e2-micro. Stop the demo. Run the three Linux commands above from the unpacked directory for a fresh installation or a Community service upgrade. Data lives in `/var/lib/oceanohub`. Follow the [SSH instructions](https://github.com/rfosete-ai/oceanohub-community/blob/v0.7.0/docs/cloud/en.md) and keep both loopback ports private. Proxy the static hostname to port 8080 only. Use a separate hostname with PHP-FPM for WordPress.
