"""Opt-in preparation for a new dedicated Ubuntu 24.04 server.

Run as root with python3 -I in a private SSH terminal. No cloud, firewall
or DNS changes. This program is never executed from the panel or the worker.
"""
import argparse
import hashlib
import ipaddress
import os
from pathlib import Path
import re
import shutil
import socket
import subprocess
import sys
import tempfile

if __package__:
    from . import setup
else:
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import setup

PACKAGES = ('caddy', 'mariadb-server', 'mariadb-client', 'ca-certificates', 'curl', 'unzip',
            'php-cli', 'php-fpm', 'php-mysql', 'php-curl', 'php-mbstring', 'php-xml', 'php-gd',
            'php-zip', 'php-intl', 'php-opcache')
WP_CLI = 'https://github.com/wp-cli/wp-cli/releases/download/v3.0.1/wp-cli-3.0.1.phar'
WP_SHA = '9fa301a5a49818abc77f5a0c70656978487cefc53150c1abc3ac2562d733a161'
CADDY = Path('/etc/caddy/Caddyfile')
IMPORT = b'import /etc/oceanohub-wp/Caddyfile\n'
HELP = 'https://github.com/rfosete-ai/oceanohub-community/blob/main/docs/WORDPRESS.md'


def valid_locale(value):
    if not re.fullmatch(r'[a-z]{2,3}(?:_[A-Z]{2})?', value):
        raise ValueError('Invalid locale.')
    return value


def capacity(profile, memory_kib, free_bytes):
    minimum = 1800 if profile == 'shop' else 850
    if memory_kib < minimum * 1024 or free_bytes < 3 * 1024**3:
        raise SystemExit('Low memory or disk. Check the planner and quotas before changing any resources.')


def check_dns(host):
    try:
        addresses = {ipaddress.ip_address(info[4][0]) for info in socket.getaddrinfo(
            setup.domain(host), 443, type=socket.SOCK_STREAM)}
    except socket.gaierror as exc:
        raise SystemExit('Check DNS A / AAAA first.') from exc
    if not addresses or any(not ip.is_global or ip.is_multicast for ip in addresses):
        raise SystemExit('Public DNS records required. Check A / AAAA.')
    return ', '.join(sorted(map(str, addresses)))


def check_platform(profile):
    if not sys.platform.startswith('linux') or os.geteuid() or not Path('/run/systemd/system').is_dir():
        raise SystemExit('Use sudo on a dedicated Ubuntu 24.04 VM.')
    import platform
    os_info = platform.freedesktop_os_release()
    if (os_info.get('ID'), os_info.get('VERSION_ID')) != ('ubuntu', '24.04'):
        raise SystemExit('Use the manual guide for other Linux distributions.')
    if not Path('/usr/bin/apt-get').is_file():
        raise SystemExit('apt-get unavailable.')
    mem = re.search(r'^MemTotal:\s+(\d+)\s+kB', Path('/proc/meminfo').read_text(), re.M)
    if not mem:
        raise SystemExit('Cannot read RAM size.')
    capacity(profile, int(mem.group(1)), min(shutil.disk_usage(path).free for path in ['/', '/var', '/usr']))


def check_wp_cli(path):
    if not os.path.lexists(path):
        return False
    if (not path.is_file() or path.is_symlink() or path.stat().st_size > 32 * 1024**2
            or path.stat().st_uid != 0 or path.stat().st_mode & 0o022
            or not os.access(path, os.X_OK) or hashlib.sha256(path.read_bytes()).hexdigest() != WP_SHA):
        raise SystemExit('Existing WP-CLI differs. Keep it and use the manual guide.')
    return True


def wp_cli():
    path = setup.WP
    if check_wp_cli(path):
        return
    if path.parent.resolve() != path.parent or not path.parent.is_dir():
        raise SystemExit('Unexpected WP-CLI destination.')
    with tempfile.TemporaryDirectory(dir=path.parent) as folder:
        downloaded = Path(folder) / 'download'
        setup.run('/usr/bin/curl', '-q', '-fsSL', '--proto', '=https', '--proto-redir', '=https',
                  '--max-filesize', '33554432', '--max-time', '160', '--retry', '2',
                  '-o', str(downloaded), WP_CLI)
        if hashlib.sha256(downloaded.read_bytes()).hexdigest() != WP_SHA:
            raise SystemExit('WP-CLI checksum mismatch. No installation.')
        downloaded.chmod(0o755)
        os.link(downloaded, path)  # Atomic, never overwrite.


def stock_caddy():
    # Use dpkg's conffile metadata only to identify local edits to the packaged example.
    if (not CADDY.is_file() or CADDY.resolve() != CADDY or CADDY.stat().st_uid != 0 or
            CADDY.stat().st_size > 65536 or CADDY.stat().st_mode & 0o022):
        raise SystemExit('Unknown Caddy configuration. Follow the manual guide.')
    original = CADDY.read_bytes()
    conffiles = setup.run('dpkg-query', '--show', '--showformat=${Conffiles}', 'caddy')
    match = re.search(r'^[ \t]*/etc/caddy/Caddyfile[ \t]+([a-f0-9]{32})[ \t]*$', conffiles, re.M)
    if not match or match[1] != hashlib.md5(original, usedforsecurity=False).hexdigest():
        raise SystemExit('Custom Caddyfile detected. No changes. Follow the manual guide.')
    return original


def fresh():
    for path in (setup.BASE, setup.ETC, setup.WORKER, setup.SYSTEM / 'oceanohub-wp.path',
                 setup.SYSTEM / 'oceanohub-wp.service', setup.SYSTEM / 'oceanohub.service.d/wordpress.conf',
                 Path('/etc/nginx'), Path('/etc/apache2/sites-enabled'), Path('/etc/caddy'),
                 Path('/var/lib/mysql'), Path('/etc/systemd/system/caddy.service.d')):
        if os.path.lexists(path):
            raise SystemExit('Existing server files at ' + str(path) + '. Keep them and use the manual guide.')
    for port in (80, 443, 3306, 2019):
        try:
            with socket.socket() as probe:
                probe.bind(('0.0.0.0', port))
        except OSError as exc:
            raise SystemExit('Port in use: ' + str(port) + '. Nothing will be replaced.') from exc
    check_wp_cli(setup.WP)


def choose_packages():
    env = dict(os.environ, DEBIAN_FRONTEND='noninteractive')
    subprocess.run(['/usr/bin/apt-get', '-o', 'APT::Update::Error-Mode=any', 'update'], check=True, env=env)
    subprocess.run(['/usr/bin/apt-get', '--no-remove', '--no-install-recommends', '-y',
                    'install', *PACKAGES], check=True, env=env)
    for unit in ('mariadb', 'php8.3-fpm', 'caddy'):
        setup.run('systemctl', 'enable', '--now', unit + '.service')
    if setup.sql('SELECT @@global.bind_address;') not in ('localhost', '127.0.0.1', '::1'):
        raise SystemExit('MariaDB must only listen locally. Check bind-address.')


def replace_config(data):
    with tempfile.NamedTemporaryFile(dir=CADDY.parent, delete=False) as out:
        temp = Path(out.name)
        out.write(data)
        out.flush()
        os.fsync(out.fileno())
    try:
        temp.chmod(0o644)
        os.replace(temp, CADDY)
    finally:
        temp.unlink(missing_ok=True)


def activate_caddy(original):
    generated = setup.ETC / 'Caddyfile'
    setup.run('runuser', '-u', 'caddy', '--', '/usr/bin/caddy', 'validate',
              '--config', str(generated), '--adapter', 'caddyfile')
    if stock_caddy() != original:
        raise SystemExit('Caddyfile changed. Follow the manual guide.')
    replace_config(IMPORT)
    try:
        setup.run('systemctl', 'reload', 'caddy.service')
    except BaseException:
        if CADDY.read_bytes() == IMPORT:
            replace_config(original)
            setup.run('systemctl', 'reload', 'caddy.service')
        raise


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('hostname', type=setup.domain)
    parser.add_argument('--profile', choices=('site', 'blog', 'shop'), default='site')
    parser.add_argument('--locale', type=valid_locale, default='en_US')
    checks = parser.add_mutually_exclusive_group()
    checks.add_argument('--check', action='store_true', help='Check only, without installing anything.')
    checks.add_argument('--new-server-check', action='store_true', help='Check before installing the panel.')
    args = parser.parse_args(argv)
    check_platform(args.profile)
    if args.new_server_check:
        if any(os.path.lexists(p) for p in ['/opt/oceanohub', '/var/lib/oceanohub', '/etc/systemd/system/oceanohub.service']):
            raise SystemExit('Community already present. Use the WordPress tab of the panel.')
    else:
        setup.check_panel()
    fresh()
    addresses = check_dns(args.hostname)
    print('Ubuntu 24.04 · WordPress ·', args.profile, '·', args.locale)
    print('DNS:', args.hostname, '→', addresses)
    print('Packages:', ', '.join(PACKAGES), '+ WP-CLI 3.0.1')
    if args.check or args.new_server_check:
        print('Preflight OK. Confirm that DNS points to this server.')
        return
    pt = args.locale.startswith('pt')
    print(('Confirme que esses IPs apontam para esta VM nova, que as portas 80 e 443 estão acessíveis '
           'e que conferiu os custos. Vamos instalar os pacotes e configurar o HTTPS. '
           'A instalação do site é confirmada depois no painel.') if pt else
          ('Confirm these addresses point to this new VM, ports 80 and 443 are reachable and you checked costs. '
           'This installs packages and configures HTTPS. Install the site separately in the private panel.'))
    if input('Digite OK / Type OK: ').strip() != 'OK':
        raise SystemExit('Cancelled.')
    email = setup.admin_email(input('WordPress admin email: ').strip())
    print('1/3 · Ubuntu')
    choose_packages()
    original = stock_caddy()
    wp_cli()
    print('2/3 · WordPress')
    setup.prepare(args.hostname, args.locale, address=email, guided=True, preferred=args.profile)
    print('3/3 · Caddy HTTPS')
    activate_caddy(original)
    print('OceanoHub → WordPress → ' + args.profile + ' · http://127.0.0.1:3420/#wordpress')
    print('SSH · sudo cat /var/lib/oceanohub/admin.key')


if __name__ == '__main__':
    try:
        if sys.platform.startswith('linux'):
            os.chdir('/')
        main()
    except (OSError, subprocess.CalledProcessError, SystemExit, EOFError, ValueError) as exc:
        if isinstance(exc, SystemExit) and not exc.code:
            raise
        print(HELP, file=sys.stderr)
        raise
