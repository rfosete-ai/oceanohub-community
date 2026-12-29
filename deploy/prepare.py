"""Baixa e confere um pacote Linux ou empacota uma compilação local fora do Git."""
import argparse
import gzip
import hashlib
import io
from pathlib import Path
import re
import tarfile
import urllib.request

from install import ROOT, VERSION, validate_runtime

INCLUDE = ['deploy/check.py', 'deploy/install.py', 'deploy/local_https.py',
           'deploy/Caddyfile', 'deploy/Caddyfile.local', 'deploy/oceanohub.service',
           'deploy/wordpress/setup.py', 'deploy/wordpress/worker.py', 'deploy/wordpress/guided.py',
           'docs/WORDPRESS.md', 'docs/FILES.md',
           'example/index.html', 'LICENSE', 'docs/NUVEM.md', 'SECURITY.md', 'INSTALL.md']
RELEASE = 'https://github.com/rfosete-ai/oceanohub-community/releases/download/v' + VERSION + '/'
PREFIX = 'oceanohub-community/'


def filename(arch):
    if arch not in ('x64', 'arm64'):
        raise SystemExit('Arquitetura desconhecida.')
    return f'oceanohub-community-{VERSION}-linux-{arch}.tar.gz'


def write_new(target, data):
    try:
        with target.open('xb') as stream:
            stream.write(data)
    except FileExistsError as exc:
        raise SystemExit('O pacote já existe. Use outro diretório com --output.') from exc
    return target


def public_file(name):
    path = ROOT / name
    if path.is_symlink() or path.resolve() != path or not path.is_file():
        raise SystemExit('Arquivo inválido ' + name)
    return path.read_bytes()


def build(arch, package, digest, output, *, notices=None):
    executable = validate_runtime(package, digest, arch)
    items = {name: public_file(name) for name in INCLUDE}
    items['bin/oceanohub'] = executable
    items['bin/SHA256SUMS'] = (digest.lower() + '  oceanohub\n').encode('ascii')
    for name, data in (notices or {}).items():
        if not re.fullmatch(r'[\w-]+\.(txt|html)', name):
            raise SystemExit('Nome de aviso inválido.')
        items['notices/' + name] = data
    # Stable timestamps and explicit paths. Never archive a checkout or a data directory.
    payload = io.BytesIO()
    with gzip.GzipFile(fileobj=payload, mode='wb', mtime=0) as stream:
        with tarfile.open(fileobj=stream, mode='w|') as tar:
            for name, data in sorted(items.items()):
                info = tarfile.TarInfo(PREFIX + name)
                info.size = len(data)
                info.mode = 0o755 if name == 'bin/oceanohub' else 0o644
                tar.addfile(info, io.BytesIO(data))
    return write_new(output / filename(arch), payload.getvalue())


def fetch(name, limit):
    with urllib.request.urlopen(RELEASE + name, timeout=120) as response:
        if not response.geturl().startswith('https://'):
            raise SystemExit('Redirecionamento sem HTTPS.')
        data = response.read(limit + 1)
    if not data or len(data) > limit:
        raise SystemExit('Tamanho inesperado ' + name)
    return data


def download(arch, output):
    name = filename(arch)
    lines = fetch('SHA256SUMS', 16384).decode('ascii').splitlines()
    expected = [line.split()[0] for line in lines if re.fullmatch(r'[a-f0-9]{64}  ' + re.escape(name), line)]
    if len(expected) != 1:
        raise SystemExit('Pacote ausente ou repetido em SHA256SUMS.')
    data = fetch(name, 64 * 1024 * 1024)
    if hashlib.sha256(data).hexdigest() != expected[0]:
        raise SystemExit('SHA-256 do pacote incorreto.')
    return write_new(output / name, data)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--arch', choices=['arm64', 'x64'], required=True)
    parser.add_argument('--output', type=Path, default=Path.cwd())
    parser.add_argument('--binary', '--offline', type=Path, help='binário Rust estático local de confiança')
    parser.add_argument('--sha256', help='SHA-256 esperado para o binário local')
    args = parser.parse_args()
    if args.sha256 and not args.binary:
        parser.error('Use --sha256 com --binary.')
    args.output.mkdir(parents=True, exist_ok=True)
    if args.binary:
        checksum = args.sha256 or hashlib.sha256(args.binary.read_bytes()).hexdigest()
        package = build(args.arch, args.binary, checksum, args.output)
    else:
        package = download(args.arch, args.output)
    print('Pacote para transferência', package)
    print('SHA-256', hashlib.sha256(package.read_bytes()).hexdigest())
    print('Na VM, confira o hash, extraia o pacote e use sudo python3 deploy/install.py --bundled')
