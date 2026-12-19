"""Instalação em VM Ubuntu com systemd. Execute a partir de uma cópia confiável."""
import argparse
import hashlib
import os
from pathlib import Path
import platform
import re
import shutil
import subprocess
import tarfile
import tempfile
import time
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
APP = Path('/opt/oceanohub')
STATE = Path('/var/lib/oceanohub')
UNIT = Path('/etc/systemd/system/oceanohub.service')
BASE = 'https://nodejs.org/dist/latest-v24.x/'
FILES = ['hub.mjs', 'src/admin.mjs', 'src/panel.mjs', 'src/ui.js', 'src/ui.css',
         'src/protocol.mjs', 'src/site-files.mjs', 'src/site-deployments.mjs']


def run(*args):
    subprocess.run(args, check=True)


def download(folder, arch):
    with urllib.request.urlopen(BASE + 'SHASUMS256.txt', timeout=30) as response:
        entries = response.read().decode().splitlines()
    for line in entries:
        digest, name = line.split()
        if re.fullmatch(r'node-v24\.\d+\.\d+-linux-' + arch + r'\.tar\.xz', name):
            target = folder / name
            with urllib.request.urlopen(BASE + name, timeout=120) as src, target.open('wb') as out:
                shutil.copyfileobj(src, out)
            return target, digest
    raise SystemExit('Distribuição Node 24 indisponível')


def extract(package, digest, arch, dest):
    if not re.fullmatch(r'node-v24\.\d+\.\d+-linux-' + arch + r'\.tar\.xz', package.name):
        raise SystemExit('Use o arquivo oficial Node 24 linux-' + arch + '.tar.xz')
    sha = hashlib.sha256()
    with package.open('rb') as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b''):
            sha.update(chunk)
        if sha.hexdigest() != digest.lower():
            raise SystemExit('SHA-256 diferente do informado')
        stream.seek(0)
        with tarfile.open(fileobj=stream, mode='r:xz') as archive:
            item = archive.getmember(package.name[:-7] + '/bin/node')
            if not item.isfile():
                raise SystemExit('Binário inválido')
            with archive.extractfile(item) as src, dest.open('xb') as out:
                shutil.copyfileobj(src, out)
    dest.chmod(0o755)


def install(args, arch):
    import pwd
    if os.geteuid():
        raise SystemExit('Execute com sudo')
    if any(p.is_symlink() for p in (APP, UNIT, STATE)):
        raise SystemExit('Destino com link simbólico')
    if APP.exists() and not (APP / '.community').is_file():
        raise SystemExit('Instalação anterior ou pasta desconhecida em /opt/oceanohub. Migre manualmente.')
    if not APP.exists() and (UNIT.exists() or STATE.exists()):
        raise SystemExit('Dados ou serviço já existentes. Revise antes de instalar.')
    with tempfile.TemporaryDirectory(dir='/opt') as tmp:
        folder = Path(tmp)
        stage = folder / 'new'
        stage.mkdir(mode=0o755)
        pkg, sha = (args.offline, args.sha256) if args.offline else download(folder, arch)
        extract(pkg, sha, arch, stage / 'node')
        for name in FILES:
            target = stage / name
            target.parent.mkdir(exist_ok=True)
            shutil.copyfile(ROOT / name, target)
            target.chmod(0o644)
        (stage / '.community').touch()
        try:
            account = pwd.getpwnam('oceano')
        except KeyError:
            run('useradd', '--system', '--user-group', '--home-dir', STATE, '--shell', '/usr/sbin/nologin', 'oceano')
            account = pwd.getpwnam('oceano')
        if account.pw_uid == 0 or account.pw_dir != str(STATE) or account.pw_shell != '/usr/sbin/nologin':
            raise SystemExit('Conta oceano incompatível')
        if APP.exists():
            run('systemctl', 'stop', 'oceanohub')
            APP.rename(folder / 'old')
        try:
            stage.rename(APP)
        except OSError:
            if (folder / 'old').exists():
                (folder / 'old').rename(APP)
            raise
        shutil.copyfile(ROOT / 'deploy/oceanohub.service', UNIT)
        UNIT.chmod(0o644)
        STATE.mkdir(mode=0o700, exist_ok=True)
        STATE.chmod(0o700)
        os.chown(STATE, account.pw_uid, account.pw_gid)
        cli = ['runuser', '-u', 'oceano', '--', 'env', 'OCEANO_HOME=' + str(STATE), APP / 'node', APP / 'hub.mjs']
        os.chdir(APP)
        if not (STATE / 'admin.key').exists():
            run(*cli, 'key')
        if not (STATE / 'active.json').exists() and not any(STATE.glob('release-*')):
            with tempfile.TemporaryDirectory(dir='/var/lib') as demo:
                html = Path(demo) / 'index.html'
                shutil.copyfile(ROOT / 'example/index.html', html)
                os.chown(html, account.pw_uid, account.pw_gid)
                os.chown(demo, account.pw_uid, account.pw_gid)
                run(*cli, 'publish', 'inicio', demo)
        run('systemctl', 'daemon-reload')
        run('systemctl', 'enable', '--now', 'oceanohub')
        for _ in range(15):
            try:
                with urllib.request.urlopen('http://127.0.0.1:3420/health', timeout=2) as response:
                    if response.read() == b'ok':
                        print('Painel pronto via túnel SSH em http://127.0.0.1:3420')
                        print('Consulte a chave na VM com sudo cat /var/lib/oceanohub/admin.key')
                        return
            except OSError:
                pass
            time.sleep(1)
        raise SystemExit('Confira sudo journalctl -u oceanohub -n 30')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--offline', type=Path)
    parser.add_argument('--sha256')
    parser.add_argument('--check', action='store_true', help='verifica pré-requisitos sem instalar')
    args = parser.parse_args()
    arch = {'x86_64': 'x64', 'aarch64': 'arm64', 'arm64': 'arm64'}.get(platform.machine().lower())
    if not arch or platform.system() != 'Linux' or not Path('/run/systemd/system').is_dir():
        raise SystemExit('Requer VM Linux x86_64 ou ARM64 com systemd')
    if bool(args.offline) != bool(args.sha256):
        parser.error('Use --offline e --sha256 juntos')
    for cmd in ['systemctl', 'runuser', 'useradd']:
        if not shutil.which(cmd):
            raise SystemExit('Comando ausente ' + cmd)
    for name in FILES + ['example/index.html', 'deploy/oceanohub.service']:
        if not (ROOT / name).is_file():
            raise SystemExit('Arquivo ausente ' + name)
    print('Plataforma linux-' + arch + ' e arquivos conferidos')
    if not args.check:
        os.umask(0o022)
        install(args, arch)
