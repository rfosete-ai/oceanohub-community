"""Diagnóstico sem credenciais. O site deve estar com uma versão ativa."""
import argparse
import hashlib
import http.client
import json
import re
import ssl
import sys


def hostname(value):
    value = value.strip().lower()
    labels = value.split('.')
    if (len(value) > 253 or len(labels) < 2
            or not all(re.fullmatch(r'[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?', label)
                       for label in labels)
            or not re.fullmatch(r'[a-z]{2,63}|xn--[a-z0-9-]+', labels[-1])
            or labels[-1] in ('local', 'localhost', 'internal', 'invalid', 'test', 'example', 'onion')
            or '.'.join(labels[-2:]) in ('example.com', 'example.org', 'example.net')):
        raise ValueError('Use um domínio público completo em ASCII, sem protocolo, porta ou caminho.')
    return value


def read(port, path, host='127.0.0.1', tls=False, context=None):
    connection = http.client.HTTPSConnection if tls else http.client.HTTPConnection
    client = connection(host, port, timeout=10, context=context) if tls else connection(host, port, timeout=4)
    try:
        client.request('GET', path, headers={'Accept-Encoding': 'identity'})
        res = client.getresponse()
        body = res.read(8388609)
        if len(body) > 8388608:
            raise ValueError('Resposta maior que 8 MiB.')
        return res.status, body, res.getheader('Location', '')
    finally:
        client.close()


def verify(domain=None, *, local_ca=None, expected_version=None):
    if read(3420, '/health')[:2] != (200, b'ok'):
        raise ValueError('O painel não respondeu em /health.')
    status, data, _ = read(3420, '/metrics')
    metrics = json.loads(data) if status == 200 else {}
    # Rollback may start the previous Community 0.4 service.
    rust = metrics.get('runtime') == 'rust' and metrics.get('version')
    if not rust and not metrics.get('node'):
        raise ValueError('Métricas indisponíveis.')
    if expected_version and rust != expected_version:
        raise ValueError('O serviço em execução não é a versão esperada.')
    status, dashboard, _ = read(3420, '/')
    if status != 200 or b'OceanoHub' not in dashboard:
        raise ValueError('Painel indisponível.')
    status, site, _ = read(8080, '/')
    if status != 200:
        raise ValueError('O site não tem uma publicação ativa acessível.')
    for path in ['/health', '/metrics', '/change', '/admin.key']:
        if read(8080, path)[0] != 404:
            raise ValueError('Rota reservada encontrada no site ' + path)
    if domain or local_ca:
        if local_ca:
            domain, http, https = 'localhost', 8081, 8443
            target = 'https://localhost:8443'
            context = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
            context.load_verify_locations(cafile=str(local_ca))
        else:
            domain, http, https = hostname(domain), 80, 443
            target = 'https://' + domain
            context = None
        code, _, location = read(http, '/', domain)
        if code not in (301, 308) or location.rstrip('/') != target:
            raise ValueError('Confira o redirecionamento de HTTP para HTTPS.')
        status, public, _ = read(https, '/', domain, True, context)
        if status != 200 or public != site:
            raise ValueError('A página HTTPS não corresponde à versão local. Confira DNS, proxy e cache.')
        if read(https, '/metrics', domain, True, context)[0] != 404:
            raise ValueError('O proxy público não isolou /metrics.')
    return hashlib.sha256(site).hexdigest()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--domain', help='verifica também DNS, redirecionamento, certificado e página pública')
    args = parser.parse_args()
    try:
        result = verify(args.domain)
    except (ValueError, OSError, http.client.HTTPException) as exc:
        sys.exit('Falha na verificação. ' + str(exc))
    print('OK • painel, métricas, isolamento e site' + (' com HTTPS' if args.domain else ' local'))
    print('SHA-256 do HTML', result)
