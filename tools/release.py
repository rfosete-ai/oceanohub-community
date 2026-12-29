"""Package the three Community executables and standalone HTML. Never publish from this tool."""
import argparse
import hashlib
from io import BytesIO
import json
from pathlib import Path
import re
import subprocess
import sys
import zipfile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'deploy'))
from prepare import PREFIX, ROOT, VERSION, build, public_file, write_new

TARGETS = {
    'arm64': 'aarch64-unknown-linux-musl',
    'x64': 'x86_64-unknown-linux-musl',
    'windows': 'x86_64-pc-windows-gnu',
}


def run(*args):
    return subprocess.check_output(args, cwd=ROOT).decode('utf-8').strip()


def sha(data):
    return hashlib.sha256(data).hexdigest()


def notices(target):
    # Read dependency notices only from locked registry packages, never the user's profile.
    meta = json.loads(run('cargo', 'metadata', '--format-version', '1', '--locked',
                          '--offline', '--filter-platform', target))
    packages = {p['name']: Path(p['manifest_path']).parent for p in meta['packages'] if p['source']}
    lines = ['OceanoHub Community ' + VERSION, target, run('rustc', '--version')]
    for p in sorted(meta['packages'], key=lambda pkg: pkg['id']):
        if not p['source']:
            if p['name'] != 'oceanohub-community' or p['version'] != VERSION:
                raise SystemExit('Unexpected path package or version')
            continue
        if not p['source'].startswith('registry+'):
            raise SystemExit('Unknown dependency source')
        name = p['name']
        directory = Path(p['manifest_path']).parent
        if name == 'winapi-x86_64-pc-windows-gnu':
            directory = packages['winapi']
        files = {f.name.lower(): f for f in directory.iterdir() if f.is_file() and not f.is_symlink()}
        selected = next((s for s in ['license-mit', 'license', 'license.txt'] if s in files), None)
        if not selected:
            raise SystemExit('Check license for ' + name)
        lines.append(f"\n--- {name} {p['version']} · {p['license']} ---\n")
        for key in [selected, 'license-unicode', 'license-third-party', 'notice', 'copyright']:
            if key in files:
                lines.append(files[key].read_text(encoding='utf-8'))
    doc = Path(run('rustc', '--print', 'sysroot')) / 'share/doc'
    data = {'dependencies.txt': '\n'.join(lines).encode('utf-8'),
            'rust-library.html': (doc / 'rust/COPYRIGHT-library.html').read_bytes()}
    if target.endswith('windows-gnu'):
        data.update({'gcc-runtime.txt': (doc / 'COPYING.RUNTIME').read_bytes(),
                     'gcc-license.txt': (doc / 'COPYING3').read_bytes()})
    return data


def pinned_installer(packages, output):
    # Pin exactly the archives just produced, including the manuals and notices.
    script = public_file('deploy/bootstrap.sh').replace(b'\r\n', b'\n').decode('utf-8')
    if f'/releases/download/v{VERSION}/$file' not in script or \
            f'oceanohub-community-{VERSION}-linux-$arch.tar.gz' not in script:
        raise SystemExit('Installer version mismatch')
    for arch in ('arm64', 'x64'):
        digest = sha(packages[arch].read_bytes())
        pattern = rf'arch={arch}; hash=[0-9a-f]{{64}}(?= ;;)'
        script, count = re.subn(pattern, f'arch={arch}; hash={digest}', script)
        if count != 1:
            raise SystemExit('Missing or ambiguous installer hash for ' + arch)
    return write_new(output / 'install.sh', script.encode('utf-8'))


def windows(binary, output, starter):
    if binary.is_symlink() or not binary.is_file():
        raise SystemExit('Missing Windows executable')
    exe = binary.read_bytes()
    offset = int.from_bytes(exe[60:64], 'little')
    if not exe.startswith(b'MZ') or exe[offset:offset+6] != b'PE\0\0\x64\x86':
        raise SystemExit('Expected x64 PE')
    included = ['LICENSE', 'INSTALL.md', 'SECURITY.md', 'example/index.html', 'deploy/check.py',
                'deploy/Caddyfile.local', 'deploy/Caddyfile', 'deploy/local_https.py']
    items = {name: public_file(name) for name in included}
    items['oceanohub.exe'] = exe
    items['Start.html'] = starter.read_bytes()
    for name in ['docs/FILES.md', 'docs/WORDPRESS.md']:
        items[name] = public_file(name)
    items['SHA256SUMS'] = (sha(exe) + '  oceanohub.exe\n').encode('ascii')
    for name, data in notices(TARGETS['windows']).items():
        items['notices/' + name] = data
    payload = BytesIO()
    with zipfile.ZipFile(payload, mode='w') as archive:
        for name, data in sorted(items.items()):
            entry = zipfile.ZipInfo(PREFIX + name)
            entry.create_system = 3
            entry.external_attr = (0o100755 if name.endswith('.exe') else 0o100644) << 16
            archive.writestr(entry, data, compress_type=zipfile.ZIP_DEFLATED)
    return write_new(output / f'oceanohub-community-{VERSION}-windows-x64.zip', payload.getvalue())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--target-dir', type=Path, default=ROOT / 'target')
    parser.add_argument('--output', type=Path, required=True, help='new or empty release directory')
    args = parser.parse_args()
    dest = args.output.resolve()
    dest.mkdir(parents=True, exist_ok=True)
    if any(dest.iterdir()):
        parser.error('Choose an empty directory')
    packages = {}
    for arch in ('arm64', 'x64'):
        binary = args.target_dir / TARGETS[arch] / 'release/oceanohub'
        packages[arch] = build(arch, binary, sha(binary.read_bytes()), dest, notices=notices(TARGETS[arch]))
    installer = pinned_installer(packages, dest)
    starter = dest / 'oceanohub-start.html'
    subprocess.run(['node', ROOT / 'tools/build-start.mjs', installer, starter], cwd=ROOT, check=True)
    assets = [*packages.values(), installer, starter]
    assets.append(windows(args.target_dir / TARGETS['windows'] / 'release/oceanohub.exe', dest, starter))
    assets.append(write_new(dest / 'oceanohub-planner.html', public_file('docs/cloud/planejador.html')))
    report = ''.join(sha(file.read_bytes()) + '  ' + file.name + '\n' for file in sorted(assets))
    write_new(dest / 'SHA256SUMS', report.encode('ascii'))
    print(report)


if __name__ == '__main__':
    main()
