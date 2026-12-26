"""Instalação em VM Ubuntu com systemd. Execute a partir de uma cópia confiável."""
import argparse
import hashlib
import os
from pathlib import Path
import platform
import re
import shutil
import socket
import subprocess
import tarfile
import tempfile
import time
import urllib.request
from http.client import HTTPException

from check import verify

ROOT = Path(__file__).resolve().parents[1]
APP = Path('/opt/oceanohub')
STATE = Path('/var/lib/oceanohub')
UNIT = Path('/etc/systemd/system/oceanohub.service')
BASE = 'https://nodejs.org/dist/latest-v24.x/'
FILES = ['hub.mjs', 'package.json', 'src/admin.mjs', 'src/panel.mjs', 'src/ui.js', 'src/ui.css', 'src/domain.mjs',
         'src/protocol.mjs', 'src/site-files.mjs', 'src/site-deployments.mjs', 'src/language.mjs', 'docs/cloud/planejador.html']
LOCALES = ('ar bn ca cs da de el en es fa fi fil fr gu he hi hu id it ja '
           'ko mr ms nb nl pa pl pt-BR ro ru sv sw ta te th tr uk ur vi zh-Hans zh-Hant').split()
FILES += [f'locales/{code}.json' for code in LOCALES]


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


def verify_stream(stream, digest):
    sha = hashlib.sha256()
    for chunk in iter(lambda: stream.read(1024 * 1024), b''):
        sha.update(chunk)
    if sha.hexdigest() != digest.lower():
        raise SystemExit('SHA-256 diferente do informado')


def runtime_name(name, arch):
    if not re.fullmatch(r'node-v24\.\d+\.\d+-linux-' + arch + r'\.tar\.xz', name):
        raise SystemExit('Use o arquivo oficial Node 24 linux-' + arch + '.tar.xz')


def bundled(root, arch):
    manifest = root / 'runtime' / 'SHA256SUMS'
    if not manifest.is_file():
        raise SystemExit('Pacote offline ausente. Gere-o com deploy/prepare.py.')
    parts = manifest.read_text(encoding='ascii').split()
    if len(parts) != 2 or not re.fullmatch('[a-f0-9]{64}', parts[0]):
        raise SystemExit('Manifesto offline inválido.')
    runtime_name(parts[1], arch)
    return manifest.parent / parts[1], parts[0]


def validate_runtime(package, digest, arch):
    runtime_name(package.name, arch)
    with package.open('rb') as stream:
        verify_stream(stream, digest)


def extract(package, digest, arch, dest):
    runtime_name(package.name, arch)
    with package.open('rb') as stream:
        verify_stream(stream, digest)
        stream.seek(0)
        with tarfile.open(fileobj=stream, mode='r|xz') as archive:
            item = next((entry for entry in archive if entry.name == package.name[:-7] + '/bin/node'), None)
            if item is None or not item.isfile():
                raise SystemExit('Binário inválido')
            with archive.extractfile(item) as src, dest.open('xb') as out:
                shutil.copyfileobj(src, out)
    dest.chmod(0o755)


def preflight():
    if any(p.is_symlink() for p in (APP, UNIT, STATE)):
        raise SystemExit('Destino com link simbólico')
    if APP.exists() and not (APP / '.community').is_file():
        raise SystemExit('Instalação anterior ou pasta desconhecida em /opt/oceanohub. Migre manualmente.')
    if not APP.exists() and (UNIT.exists() or STATE.exists()):
        raise SystemExit('Dados ou serviço já existentes. Revise antes de instalar.')
    if APP.exists() and (not UNIT.is_file() or not STATE.is_dir()):
        raise SystemExit('Instalação incompleta. Revise os dados e a unidade systemd antes de atualizar.')
    if not APP.exists():
        for port in (3420, 8080):
            try:
                with socket.socket() as probe:
                    probe.bind(('127.0.0.1', port))
            except OSError as exc:
                raise SystemExit(f'Porta {port} indisponível. Use uma VM dedicada.') from exc
    if shutil.disk_usage('/opt').free < 400 * 1024 ** 2:
        raise SystemExit('Reserve ao menos 400 MiB livres em /opt.')


def wait_ready():
    for _ in range(30):
        try:
            verify()
            run('systemctl', 'is-active', '--quiet', 'oceanohub')
            return
        except (ValueError, OSError, HTTPException) as exc:
            reason = str(exc)
            time.sleep(1)
    raise RuntimeError(reason + ' Confira sudo journalctl -u oceanohub -n 30')


def start():
    run('systemctl', 'daemon-reload')
    run('systemctl', 'enable', '--now', 'oceanohub')
    wait_ready()


def initialize(account):
    STATE.mkdir(mode=0o700, exist_ok=True)
    STATE.chmod(0o700)
    os.chown(STATE, account.pw_uid, account.pw_gid)
    cli = ['runuser', '-u', 'oceano', '--', 'env', 'OCEANO_HOME=' + str(STATE), APP / 'node', APP / 'hub.mjs']
    if not (STATE / 'admin.key').exists():
        run(*cli, 'key')
    if not (STATE / 'active.json').exists() and not any(STATE.glob('release-*')):
        with tempfile.TemporaryDirectory(dir='/var/lib') as demo:
            html = Path(demo) / 'index.html'
            shutil.copyfile(ROOT / 'example/index.html', html)
            os.chown(html, account.pw_uid, account.pw_gid)
            os.chown(demo, account.pw_uid, account.pw_gid)
            run(*cli, 'publish', 'inicio', demo)


def switch(stage, account):
    # Keep the previous program outside the disposable staging directory until verified.
    old = None
    if APP.exists():
        if (STATE / 'writer.lock').exists():
            raise SystemExit('Publicação em andamento. Tente novamente ao terminar.')
        old = Path(tempfile.mkdtemp(prefix='.oceanohub-previous-', dir=APP.parent))
        shutil.copy2(UNIT, old / 'service')
        run('systemctl', 'stop', 'oceanohub')
        try:
            APP.rename(old / 'program')
        except OSError:
            run('systemctl', 'start', 'oceanohub')
            shutil.rmtree(old)
            raise
    try:
        stage.rename(APP)
        shutil.copyfile(ROOT / 'deploy/oceanohub.service', UNIT)
        UNIT.chmod(0o644)
        initialize(account)
        start()
    except BaseException:
        if old:
            print('Falha na atualização. Recuperando os arquivos guardados em', old)
            run('systemctl', 'stop', 'oceanohub')
            if APP.exists():
                APP.rename(stage)
            (old / 'program').rename(APP)
            shutil.copy2(old / 'service', UNIT)
            start()
            shutil.rmtree(old)
            print('O serviço anterior voltou a responder.')
        raise
    if old:
        shutil.rmtree(old)


def install(args, arch):
    import pwd
    os.chdir('/opt')
    with tempfile.TemporaryDirectory(dir='/opt') as tmp:
        folder = Path(tmp)
        stage = folder / 'new'
        stage.mkdir(mode=0o755)
        pkg, sha = (args.offline, args.sha256) if args.offline else download(folder, arch)
        extract(pkg, sha, arch, stage / 'node')
        for name in FILES:
            target = stage / name
            target.parent.mkdir(parents=True, exist_ok=True)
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
        switch(stage, account)
        print('Painel pronto via túnel SSH em http://127.0.0.1:3420')
        print('Consulte a chave na VM com sudo cat /var/lib/oceanohub/admin.key')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--offline', type=Path)
    parser.add_argument('--sha256')
    parser.add_argument('--bundled', action='store_true', help='usa o Node incluído por prepare.py')
    parser.add_argument('--check', action='store_true', help='verifica pré-requisitos sem instalar')
    args = parser.parse_args()
    arch = {'x86_64': 'x64', 'aarch64': 'arm64', 'arm64': 'arm64'}.get(platform.machine().lower())
    if not arch or platform.system() != 'Linux' or not Path('/run/systemd/system').is_dir():
        raise SystemExit('Requer VM Linux x86_64 ou ARM64 com systemd')
    if args.bundled:
        if args.offline or args.sha256:
            parser.error('Escolha --bundled ou --offline com --sha256.')
        args.offline, args.sha256 = bundled(ROOT, arch)
    if bool(args.offline) != bool(args.sha256):
        parser.error('Use --offline e --sha256 juntos')
    if args.offline:
        args.offline = args.offline.resolve(strict=True)
        if not re.fullmatch('[a-fA-F0-9]{64}', args.sha256):
            parser.error('Informe o SHA-256 com 64 dígitos hexadecimais.')
    for cmd in ['systemctl', 'runuser', 'useradd']:
        if not shutil.which(cmd):
            raise SystemExit('Comando ausente ' + cmd)
    for name in FILES + ['example/index.html', 'deploy/oceanohub.service']:
        if not (ROOT / name).is_file():
            raise SystemExit('Arquivo ausente ' + name)
    if args.check:
        preflight()
        if args.offline:
            validate_runtime(args.offline, args.sha256, arch)
        print('Plataforma linux-' + arch + ', arquivos e destino conferidos')
    else:
        import fcntl
        if os.geteuid():
            raise SystemExit('Execute com sudo')
        os.umask(0o022)
        with open('/run/oceanohub-install.lock', 'a') as lock:
            try:
                fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError:
                raise SystemExit('Outra instalação está em andamento.')
            preflight()
            install(args, arch)
