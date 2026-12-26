"""Exercise both directions of a real 0.4.0 upgrade in a disposable directory."""
import argparse
from contextlib import contextmanager
import hashlib
import http.client
from io import BytesIO
import json
import os
from pathlib import Path
import socket
import statistics
import subprocess
from tempfile import TemporaryDirectory
import time
import zipfile

REPO = Path(__file__).resolve().parents[1]
LEGACY = '77f36b87218dc27370d81c160ebfc6e8acc0d4b0'


def extract_old(target):
    archive = subprocess.check_output(['git', 'archive', '--format=zip', LEGACY,
                                       'hub.mjs', 'src', 'example', 'package.json', 'locales',
                                       'docs/cloud/planejador.html'], cwd=REPO)
    with zipfile.ZipFile(BytesIO(archive)) as z:
        z.extractall(target)


def get(port, path):
    client = http.client.HTTPConnection('127.0.0.1', port, timeout=5)
    try:
        client.request('GET', path)
        response = client.getresponse()
        assert response.status == 200, (path, response.status)
        return response.read()
    finally:
        client.close()


@contextmanager
def running(cli, cwd, env):
    p = subprocess.Popen([*cli, 'serve'], cwd=cwd, env=env, stdout=subprocess.DEVNULL)
    try:
        for _ in range(200):
            if p.poll() is not None:
                raise RuntimeError('Server exited')
            try:
                if get(3420, '/health') == b'ok':
                    break
            except OSError:
                time.sleep(.05)
        else:
            raise TimeoutError('Server not ready')
        yield
    finally:
        if p.poll() is None:
            p.terminate()
        p.wait(timeout=10)


def measure(label):
    samples, elapsed = [], []
    for i in range(6):
        start = time.perf_counter()
        for _ in range(20):
            assert get(8080, '/') == b'second'
            assert b'example-v2' in get(3420, '/')
            metrics = json.loads(get(3420, '/metrics'))
            assert metrics['rss'] > 0
        if i:  # discard warm-up
            elapsed.append(round((time.perf_counter() - start) * 1000, 2))
            samples.append(round(metrics['rss'] / 1048576, 2))
    print(label, 'RSS MiB', samples, 'median', statistics.median(samples),
          'ms per 60 GETs', elapsed, 'median', statistics.median(elapsed), flush=True)


def fingerprint(state):
    return {p.relative_to(state): hashlib.sha256(p.read_bytes()).digest()
            for p in state.rglob('*') if p.is_file()}


def verify(root, exe, benchmark):
    for port in (3420, 8080):
        with socket.socket() as probe:
            if os.name == 'posix':
                probe.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            probe.bind(('127.0.0.1', port))
    old = root / 'previous'
    extract_old(old)
    data, website = root / 'data', root / 'website'
    website.mkdir(mode=0o700)
    env = dict(os.environ, OCEANO_HOME=str(data))
    legacy = ['node', str(old / 'hub.mjs')]

    def invoke(cli, *args):
        subprocess.run([*cli, *args], cwd=root, env=env, check=True,
                       stdout=subprocess.DEVNULL, timeout=15)

    invoke(legacy, 'key')
    key = (data / 'admin.key').read_bytes()
    for name, value in (('example-v1', 'first'), ('example-v2', 'second')):
        (website / 'index.html').write_bytes(value.encode('ascii'))
        (website / 'olá.txt').write_bytes('Olá'.encode('utf-8'))
        invoke(legacy, 'publish', name, str(website))
    original = fingerprint(data)
    if benchmark:
        with running(legacy, root, env):
            measure('0.4.0')
    if not exe:
        return
    new = [str(exe.resolve(strict=True))]
    invoke(new, 'check')
    with running(new, root, env):
        assert get(8080, '/') == b'second'
        assert get(8080, '/ol%C3%A1.txt') == 'Olá'.encode('utf-8')
        html = get(3420, '/')
        assert b'example-v1' in html and b'example-v2' in html and key not in html
        if benchmark:
            measure('0.5.0')
        assert original == fingerprint(data)
        invoke(new, 'activate', 'example-v1')
        assert get(8080, '/') == b'first'
        (website / 'index.html').write_bytes(b'third')
        invoke(new, 'publish', 'example-v3', str(website))
        assert get(8080, '/') == b'third'
    # A user rolling back the executable must still be able to read the new data.
    with running(legacy, root, env):
        assert get(8080, '/') == b'third'
        assert b'example-v3' in get(3420, '/')
        invoke(legacy, 'activate', 'example-v2')
        assert get(8080, '/') == b'second'
    invoke(new, 'check')
    assert (data / 'admin.key').read_bytes() == key
    assert len(list(data.glob('release-*'))) == 3
    print('OK 0.4.0 -> 0.5.0 -> 0.4.0, same key, manifests, active site and rollback')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--binary', type=Path)
    parser.add_argument('--benchmark', action='store_true')
    args = parser.parse_args()
    if not args.binary and not args.benchmark:
        parser.error('Pass --binary to test the migration or --benchmark for the baseline')
    with TemporaryDirectory(prefix='oceano-upgrade-') as work:
        verify(Path(work).resolve(), args.binary, args.benchmark)
