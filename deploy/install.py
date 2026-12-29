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
import struct
import tempfile
import time
from http.client import HTTPException

from check import verify

ROOT = Path(__file__).resolve().parents[1]
APP = Path('/opt/oceanohub')
STATE = Path('/var/lib/oceanohub')
UNIT = Path('/etc/systemd/system/oceanohub.service')
VERSION = '0.7.1'
MAX_BINARY = 32 * 1024 * 1024


def run(*args):
    subprocess.run(args, check=True)


def bundled(root, arch):
    manifest = root / 'bin' / 'SHA256SUMS'
    if manifest.is_symlink() or not manifest.is_file() or manifest.stat().st_size > 256:
        raise SystemExit('Pacote offline ausente ou inválido. Use deploy/prepare.py antes de instalar.')
    parts = manifest.read_text(encoding='ascii').split()
    if len(parts) != 2 or not re.fullmatch('[a-f0-9]{64}', parts[0]) or parts[1] != 'oceanohub':
        raise SystemExit('Manifesto offline inválido.')
    binary = manifest.parent / 'oceanohub'
    validate_runtime(binary, parts[0], arch)
    return binary, parts[0]


def check_elf(data, arch):
    """Reject another architecture or a loader dependency before stopping any service."""
    if len(data) < 64 or data[:7] != b'\x7fELF\x02\x01\x01':
        raise SystemExit('Esperado um executável ELF de 64 bits para Linux.')
    kind, machine = struct.unpack_from('<HH', data, 16)
    if kind not in (2, 3) or machine != {'x64': 62, 'arm64': 183}.get(arch):
        raise SystemExit('Arquitetura incompatível com linux-' + arch)
    offset, = struct.unpack_from('<Q', data, 32)
    size, count = struct.unpack_from('<HH', data, 54)
    if size != 56 or not count or offset < 64 or offset + size * count > len(data):
        raise SystemExit('Cabeçalho ELF inválido.')
    types = {struct.unpack_from('<I', data, offset + i * size)[0] for i in range(count)}
    if 1 not in types or 3 in types:
        raise SystemExit('Use um executável estático do alvo Linux musl.')


def validate_runtime(package, digest, arch):
    if package.is_symlink() or not package.is_file() or package.stat().st_size > MAX_BINARY:
        raise SystemExit('Binário ausente ou inválido.')
    with package.open('rb') as stream:
        data = stream.read(MAX_BINARY + 1)
    if len(data) > MAX_BINARY or hashlib.sha256(data).hexdigest() != digest.lower():
        raise SystemExit('SHA-256 diferente do informado')
    check_elf(data, arch)
    return data


def extract(package, digest, arch, dest):
    data = validate_runtime(package, digest, arch)
    with dest.open('xb') as out:
        out.write(data)
    dest.chmod(0o755)


def preflight():
    if any(p.is_symlink() for p in (APP, UNIT, STATE)):
        raise SystemExit('Destino com link simbólico')
    if APP.exists() and ((APP / '.community').is_symlink() or not (APP / '.community').is_file()):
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


def wait_ready(expected):
    for _ in range(30):
        try:
            verify(expected_version=expected)
            run('systemctl', 'is-active', '--quiet', 'oceanohub')
            return
        except (ValueError, OSError, HTTPException) as exc:
            reason = str(exc)
            time.sleep(1)
    raise RuntimeError(reason + ' Confira sudo journalctl -u oceanohub -n 30')


def start(expected=None):
    run('systemctl', 'daemon-reload')
    run('systemctl', 'enable', '--now', 'oceanohub')
    wait_ready(expected)


def initialize(account, *, upgrade):
    cli = ['runuser', '-u', 'oceano', '--', 'env', 'OCEANO_HOME=' + str(STATE), APP / 'oceanohub']
    if not upgrade:
        STATE.mkdir(mode=0o700)
        os.chown(STATE, account.pw_uid, account.pw_gid)
        run(*cli, 'init')
    # Never create a replacement key or publish an example during an upgrade.
    run(*cli, 'check')


def switch(stage, account):
    # Keep the previous program outside the disposable staging directory until verified.
    old = None
    if APP.exists():
        if (STATE / 'writer.lock').exists() or (STATE / 'activation.json').exists():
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
        initialize(account, upgrade=old is not None)
        start(VERSION)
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


def copy_wordpress_tools(stage):
    # Stored under /opt, separately from the website and the unprivileged worker.
    dest = stage / 'wordpress'
    dest.mkdir(mode=0o755)
    for name in ('setup.py', 'guided.py', 'worker.py'):
        source = ROOT / 'deploy/wordpress' / name
        if source.is_symlink() or source.resolve() != source or not source.is_file():
            raise SystemExit('Invalid WordPress helper ' + name)
        output = dest / name
        with output.open('xb') as stream:
            stream.write(source.read_bytes())
        output.chmod(0o644)


def install(args, arch):
    import pwd
    os.chdir('/opt')
    with tempfile.TemporaryDirectory(dir='/opt') as tmp:
        folder = Path(tmp)
        stage = folder / 'new'
        stage.mkdir(mode=0o755)
        extract(args.offline, args.sha256, arch, stage / 'oceanohub')
        copy_wordpress_tools(stage)
        (stage / '.community').write_text(VERSION + '\n', encoding='ascii')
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
    parser.add_argument('--bundled', action='store_true', help='verifica e usa o binário Rust incluído no pacote')
    parser.add_argument('--check', action='store_true', help='verifica pré-requisitos sem instalar')
    args = parser.parse_args()
    arch = {'x86_64': 'x64', 'aarch64': 'arm64', 'arm64': 'arm64'}.get(platform.machine().lower())
    if not arch or platform.system() != 'Linux' or not Path('/run/systemd/system').is_dir():
        raise SystemExit('Requer VM Linux x86_64 ou ARM64 com systemd')
    if args.bundled or not (args.offline or args.sha256):
        if args.offline or args.sha256:
            parser.error('Escolha --bundled ou --offline com --sha256.')
        args.offline, args.sha256 = bundled(ROOT, arch)
    if bool(args.offline) != bool(args.sha256):
        parser.error('Use --offline e --sha256 juntos')
    if args.offline:
        args.offline = args.offline.absolute()
        if not re.fullmatch('[a-fA-F0-9]{64}', args.sha256):
            parser.error('Informe o SHA-256 com 64 dígitos hexadecimais.')
    for cmd in ['systemctl', 'runuser', 'useradd']:
        if not shutil.which(cmd):
            raise SystemExit('Comando ausente ' + cmd)
    for name in ['deploy/oceanohub.service', 'deploy/wordpress/worker.py', 'deploy/wordpress/setup.py',
                 'deploy/wordpress/guided.py']:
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
