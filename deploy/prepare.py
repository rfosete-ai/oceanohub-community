"""Cria um pacote de instalação Ubuntu offline fora do Git, na estação conectada."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import re
import tarfile
import tempfile

from install import ROOT, FILES, download, validate_runtime

INCLUDE = [*FILES, 'deploy/check.py', 'deploy/install.py', 'deploy/local_https.py',
           'deploy/Caddyfile', 'deploy/Caddyfile.local', 'deploy/oceanohub.service',
           'example/index.html', 'LICENSE', 'docs/NUVEM.md', 'SECURITY.md']


def build(arch, package, digest, output):
    validate_runtime(package, digest, arch)
    version = json.loads((ROOT / 'package.json').read_text(encoding='utf-8'))['version']
    if not re.fullmatch(r'\d+\.\d+\.\d+', version):
        raise SystemExit('Versão inválida.')
    target = output / f'oceanohub-community-{version}-linux-{arch}.tar.gz'
    prefix = 'oceanohub-community/'
    with tempfile.TemporaryDirectory(dir=output) as tmp:
        partial = Path(tmp) / 'bundle.tar.gz'
        with tarfile.open(partial, 'w:gz', compresslevel=1) as tar:
            for name in INCLUDE:
                path = ROOT / name
                if path.is_symlink() or path.resolve() != path or not path.is_file():
                    raise SystemExit('Arquivo inválido ' + name)
                data = path.read_bytes()
                info = tarfile.TarInfo(prefix + name)
                info.size = len(data)
                tar.addfile(info, io.BytesIO(data))
            manifest = (digest.lower() + '  ' + package.name + '\n').encode('ascii')
            info = tarfile.TarInfo(prefix + 'runtime/SHA256SUMS')
            info.size = len(manifest)
            tar.addfile(info, io.BytesIO(manifest))
            info = tarfile.TarInfo(prefix + 'runtime/' + package.name)
            info.size = package.stat().st_size
            with package.open('rb') as binary:
                tar.addfile(info, binary)
        if target.exists() or target.is_symlink():
            raise SystemExit('O pacote já existe. Use outro diretório com --output.')
        partial.rename(target)
    return target


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--arch', choices=['arm64', 'x64'], required=True)
    parser.add_argument('--output', type=Path, default=Path.cwd())
    parser.add_argument('--offline', type=Path, help='arquivo oficial Node 24 já baixado')
    parser.add_argument('--sha256')
    args = parser.parse_args()
    if bool(args.offline) != bool(args.sha256):
        parser.error('Use --offline e --sha256 juntos.')
    args.output.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as temp:
        runtime, checksum = (args.offline, args.sha256) if args.offline else download(Path(temp), args.arch)
        package = build(args.arch, runtime, checksum, args.output)
    print('Pacote para transferência', package)
    print('SHA-256', hashlib.sha256(package.read_bytes()).hexdigest())
    print('Na VM, extraia o pacote e use sudo python3 deploy/install.py --bundled')
