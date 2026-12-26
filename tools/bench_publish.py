"""Run against a local release binary with both loopback ports free."""
import os
from pathlib import Path
import statistics
import subprocess
import sys
from tempfile import TemporaryDirectory
from time import perf_counter
from verify_upgrade import running, get


def bench(binary, root):
    cli = [str(binary.resolve(strict=True))]
    env = dict(os.environ, OCEANO_HOME=str(root / 'data'))
    site = root / 'site'
    site.mkdir()

    def run(*args):
        subprocess.run([*cli, *args], cwd=root, env=env, check=True,
                       stdout=subprocess.DEVNULL, timeout=30)

    run('key')
    page = site / 'index.html'
    page.write_bytes(b'base')
    run('publish', 'base', str(site))
    with running(cli, root, env):
        publish, rollback = [], []
        for i in range(6):
            content = str(i).encode() * 1048576
            page.write_bytes(content)
            for args, expected, results in [
                (('publish', 'sample-' + str(i), str(site)), content, publish),
                (('activate', 'base'), b'base', rollback),
            ]:
                start = perf_counter()
                run(*args)
                if get(8080, '/') != expected:
                    raise RuntimeError('Unexpected response')
                if i:
                    results.append(round(1000 * (perf_counter() - start), 2))
        for name, samples in [('publish', publish), ('rollback', rollback)]:
            print(name, samples, 'median ms', statistics.median(samples))


if __name__ == '__main__':
    with TemporaryDirectory() as work:
        bench(Path(sys.argv[1]), Path(work).resolve())
