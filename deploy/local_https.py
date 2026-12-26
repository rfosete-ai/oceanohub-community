"""Teste HTTPS descartável em localhost. Não modifica a confiança do sistema."""
import argparse
from http.client import HTTPException
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time

from check import verify


def test_proxy(caddy):
    verify()
    config = Path(__file__).resolve().with_name('Caddyfile.local')
    with tempfile.TemporaryDirectory(prefix='oceano-https-') as scratch:
        env = dict(os.environ, XDG_DATA_HOME=scratch, XDG_CONFIG_HOME=scratch, APPDATA=scratch)
        args = ['--adapter', 'caddyfile', '--config', str(config)]
        subprocess.run([caddy, 'validate', *args], env=env, cwd=scratch, check=True)
        proc = subprocess.Popen([caddy, 'run', *args], env=env, cwd=scratch)
        try:
            ca = Path(scratch) / 'caddy/pki/authorities/local/root.crt'
            limit = time.monotonic() + 60
            while True:
                if proc.poll() is not None:
                    raise RuntimeError('O Caddy não iniciou. Confira as portas locais 8081 e 8443.')
                try:
                    digest = verify(local_ca=ca)
                    break
                except (OSError, HTTPException):
                    if time.monotonic() >= limit:
                        raise
                    time.sleep(0.5)
            print('OK - http://localhost:8081 -> https://localhost:8443')
            print('Certificado, conteúdo e isolamento conferidos. SHA-256', digest)
        finally:
            if proc.poll() is None:
                proc.terminate()
                try:
                    proc.wait(timeout=10)
                except subprocess.TimeoutExpired:
                    proc.kill()
                    proc.wait()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--caddy', default='caddy', help='caminho para o executável do Caddy 2')
    args = parser.parse_args()
    binary = shutil.which(args.caddy)
    if not binary:
        sys.exit('Instale Caddy 2 ou indique o executável com --caddy.')
    try:
        test_proxy(str(Path(binary).resolve()))
    except (OSError, ValueError, HTTPException, RuntimeError, subprocess.CalledProcessError) as exc:
        sys.exit('Confira se o site e o painel estão em execução. ' + str(exc))
