"""One-time preparation, deliberately separate from the network-facing panel.

Run from a reviewed Community checkout as root on a fresh, dedicated Linux VM.
No package installation, DNS changes, firewall rules or Caddy reloads.
"""
import argparse
import http.client
import json
import os
from pathlib import Path
import re
import secrets
import shutil
import subprocess
import sys

BASE = Path('/var/lib/oceanohub-wp')
ETC = Path('/etc/oceanohub-wp')
WORKER = Path('/usr/local/lib/oceanohub-wp')
SYSTEM = Path('/etc/systemd/system')
WP = Path('/usr/local/bin/wp')
USER = 'oceano-wp'
GROUP = 'oceano-wp-bridge'
DB = 'oceanohub_wordpress'


def domain(value):
    name = value.lower()
    parts = name.split('.')
    if (len(name) > 253 or len(parts) < 2
            or not all(re.fullmatch(r'[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?', p) for p in parts)
            or not re.fullmatch(r'(?:[a-z]{2,63}|xn--[a-z0-9-]+)', parts[-1])
            or parts[-1] in ('internal', 'local', 'localhost', 'test', 'invalid', 'example', 'onion')
            or '.'.join(parts[-2:]) in ('example.org', 'example.com', 'example.net')):
        raise ValueError('Use a separate public hostname in ASCII.')
    return name


def caddy(host):
    # A marker outside the web root gates all requests, including static assets.
    return '''%s {
    encode zstd gzip
    header X-Content-Type-Options "nosniff"
    header Referrer-Policy "strict-origin-when-cross-origin"
    header X-Frame-Options "SAMEORIGIN"
    @ready file {
        root /var/lib/oceanohub-wp/gate
        try_files online
    }
    handle @ready {
        root * /var/lib/oceanohub-wp/data/public
        @denied path_regexp restricted (?i)(?:/\\.|/wp-config\\.php|/wp-admin/(?:install|setup-config)\\.php|/wp-content/(?:uploads|cache|upgrade)/.*\\.(?:php|phtml|phar)|\\.(?:sql|bak|ini|log|env|tar|gz|swp|orig|old)$)
        respond @denied 404
        @assets {
            path_regexp static (?i)\\.(?:css|js|png|jpe?g|gif|webp|avif|woff2?)$
            file
        }
        header @assets Cache-Control "public, max-age=86400"
        request_body {
            max_size 20MB
        }
        php_fastcgi unix//run/php/oceanohub-wp.sock
        file_server
    }
    handle {
        header X-Oceano-Gate "closed"
        header Retry-After "300"
        respond "Offline" 503
    }
}
''' % domain(host)


def php_pool():
    return '''[oceanohub-wp]
user = oceano-wp
group = oceano-wp
listen = /run/php/oceanohub-wp.sock
listen.owner = caddy
listen.group = caddy
listen.mode = 0600
pm = ondemand
pm.max_children = 2
pm.process_idle_timeout = 12s
pm.max_requests = 250
request_terminate_timeout = 100s
security.limit_extensions = .php
clear_env = yes
php_admin_value[memory_limit] = 256M
php_admin_value[upload_max_filesize] = 16M
php_admin_value[post_max_size] = 20M
php_admin_flag[display_errors] = off
php_admin_flag[expose_php] = off
php_admin_flag[session.cookie_httponly] = on
php_admin_flag[session.cookie_secure] = on
php_admin_flag[allow_url_include] = off
php_admin_flag[opcache.enable] = on
php_admin_flag[opcache.validate_timestamps] = on
'''


def wp_config(host, dbhost='localhost', username=USER, password='', dbname=DB):
    # All database arguments are set by this installer, never by a network request.
    options = {
        'DB_NAME': dbname, 'DB_USER': username, 'DB_PASSWORD': password, 'DB_HOST': dbhost,
        'DB_CHARSET': 'utf8mb4', 'DB_COLLATE': '', 'WP_HOME': 'https://' + domain(host),
        'WP_SITEURL': 'https://' + domain(host), 'WP_MEMORY_LIMIT': '256M',
        'WP_MAX_MEMORY_LIMIT': '256M', 'FS_METHOD': 'direct',
    }
    for purpose in ['AUTH', 'SECURE_AUTH', 'LOGGED_IN', 'NONCE']:
        for suffix in ['KEY', 'SALT']:
            options[purpose + '_' + suffix] = secrets.token_urlsafe(48)
    lines = ['<?php', "if (PHP_SAPI !== 'cli' && !is_file(dirname(__DIR__) . '/gate/online')) {",
             "    http_response_code(503); exit;", "}"]
    for key, value in options.items():
        if "'" in value or '\\' in value or '\n' in value:
            raise ValueError('unsupported constant')
        lines.append(f"define('{key}', '{value}');")
    return '\n'.join(lines) + """
define('DISALLOW_FILE_EDIT', true);
define('FORCE_SSL_ADMIN', true);
define('WP_POST_REVISIONS', 6);
define('EMPTY_TRASH_DAYS', 14);
define('WP_DEBUG', false);
$table_prefix = 'ohwp_';
if (!defined('ABSPATH')) define('ABSPATH', __DIR__ . '/public/');
require_once ABSPATH . 'wp-settings.php';
"""


def service():
    return '''[Unit]
Description=OceanoHub WordPress job
After=network-online.target mariadb.service

[Service]
Type=oneshot
User=oceano-wp
Group=oceano-wp
SupplementaryGroups=oceano-wp-bridge
WorkingDirectory=/var/lib/oceanohub-wp/private
Environment=HOME=/var/lib/oceanohub-wp/private
Environment=WP_CLI_CACHE_DIR=/var/lib/oceanohub-wp/private/cache
Environment=PATH=/usr/local/bin:/usr/bin:/bin
ExecStart=/usr/bin/python3 -I /usr/local/lib/oceanohub-wp/worker.py
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ReadWritePaths=/var/lib/oceanohub-wp
InaccessiblePaths=-/var/lib/oceanohub -/etc/oceanohub-wp/first-login
CapabilityBoundingSet=
RestrictAddressFamilies=AF_INET AF_INET6 AF_UNIX
TimeoutStartSec=25min
UMask=0022
'''


WATCH = '''[Unit]
Description=OceanoHub WordPress inbox

[Path]
PathExists=/var/lib/oceanohub-wp/bridge/inbox/request.json

[Install]
WantedBy=multi-user.target
'''
DROPIN = '''[Service]
Environment=OCEANO_WORDPRESS=/var/lib/oceanohub-wp/bridge
SupplementaryGroups=oceano-wp-bridge
ReadWritePaths=/var/lib/oceanohub-wp/bridge/inbox
'''


def run(*args, data=None):
    return subprocess.run(args, check=True, text=True, input=data, stdout=subprocess.PIPE).stdout.strip()


def sql(script):
    return run('/usr/bin/mariadb', '--no-defaults', '--protocol=socket', '--batch',
               '--skip-column-names', data=script)


def check_panel():
    # Never send an admin key, consult external proxies, or follow redirects.
    conn = http.client.HTTPConnection('127.0.0.1', 3420, timeout=5)
    try:
        conn.request('GET', '/wordpress')
        response = conn.getresponse()
        if (response.status != 200 or response.read(16).strip() != b'null'
                or response.getheader('Content-Type', '').split(';')[0] != 'application/json'):
            raise SystemExit('Use a Community build with the optional WordPress tab and no existing bridge.')
    except (OSError, http.client.HTTPException) as error:
        raise SystemExit('Private Community panel unavailable on 127.0.0.1:3420.') from error
    finally:
        conn.close()


def php_paths(version):
    # Ubuntu names the executable and its systemd unit in different orders.
    return (Path(f'/etc/php/{version}/fpm/pool.d/oceanohub-wp.conf'),
            f'php{version}-fpm', f'/usr/sbin/php-fpm{version}')


def preflight():
    if not sys.platform.startswith('linux') or os.geteuid():
        raise SystemExit('Use sudo on the Linux VM.')
    import pwd
    import grp
    for name in ['caddy', 'oceano']:
        pwd.getpwnam(name)
    for cmd in ['/usr/bin/php', '/usr/bin/mariadb', '/usr/bin/mariadb-dump', WP, 'systemctl',
                'caddy', 'groupadd', 'useradd']:
        if not shutil.which(cmd):
            raise SystemExit(f'Missing {cmd}. See docs/WORDPRESS.md.')
    if not (SYSTEM / 'oceanohub.service').is_file():
        raise SystemExit('Install the Community service before adding WordPress.')
    for lookup, name in [(pwd.getpwnam, USER), (grp.getgrnam, USER), (grp.getgrnam, GROUP)]:
        try:
            lookup(name)
        except KeyError:
            continue
        raise SystemExit(f'Account already in use: {name}')
    php = run('/usr/bin/php', '-r', 'echo PHP_MAJOR_VERSION.".".PHP_MINOR_VERSION;')
    if not re.fullmatch(r'\d+\.\d+', php) or tuple(map(int, php.split('.'))) < (8, 3):
        raise SystemExit('Install PHP 8.3+ with FPM.')
    modules = {m.lower() for m in run('/usr/bin/php', '-m').splitlines()}
    missing = {'mysqli', 'curl', 'mbstring', 'dom', 'gd', 'zip', 'intl', 'openssl', 'zend opcache'} - modules
    if missing:
        raise SystemExit('Missing PHP extensions: ' + ', '.join(sorted(missing)))
    pool, fpm, fpm_exe = php_paths(php)
    # Validate the same executable before and after adding the pool.
    if not pool.parent.is_dir() or not Path(fpm_exe).is_file():
        raise SystemExit('Missing PHP-FPM or unexpected distribution.')
    for service_name in ('mariadb', fpm, 'caddy', 'oceanohub'):
        run('systemctl', 'is-active', '--quiet', service_name + '.service')
    check_panel()
    run(fpm_exe, '-t')
    version = sql('SELECT VERSION();')
    if 'MariaDB' not in version or tuple(map(int, version.split('.')[:2])) < (10, 11):
        raise SystemExit('Use MariaDB 10.11+ with local socket authentication.')
    if sql(f"SELECT SCHEMA_NAME FROM information_schema.SCHEMATA WHERE SCHEMA_NAME='{DB}';"
           f"SELECT User FROM mysql.user WHERE User='{USER}';"):
        raise SystemExit('WordPress database or account already exists.')
    if not sql("SELECT PLUGIN_NAME FROM information_schema.PLUGINS WHERE PLUGIN_NAME='unix_socket' AND PLUGIN_STATUS='ACTIVE';"):
        raise SystemExit('MariaDB needs the unix_socket authentication plugin.')
    module = Path(__file__).resolve().with_name('worker.py')
    if not module.is_file() or module.is_symlink():
        raise SystemExit('Missing worker.')
    for path in [BASE, ETC, WORKER, pool, SYSTEM / 'oceanohub-wp.service', SYSTEM / 'oceanohub-wp.path',
                 SYSTEM / 'oceanohub.service.d/wordpress.conf']:
        if os.path.lexists(path) or path.parent.resolve() != path.parent:
            raise SystemExit('Refusing to replace ' + str(path))
    return pool, fpm, fpm_exe, module


def directory(path, mode, user='root', group='root'):
    path.mkdir()
    shutil.chown(path, user=user, group=group)
    path.chmod(mode)


def create(path, data, mode=0o644, user='root', group='root'):
    with path.open('x', encoding='utf-8', newline='\n') as f:
        f.write(data)
    shutil.chown(path, user=user, group=group)
    path.chmod(mode)


def admin_email(email):
    if len(email) > 100 or not re.fullmatch(r'[a-zA-Z0-9_.+%-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}', email):
        raise SystemExit('Invalid email.')
    return email


def prepare(host, locale, *, address=None, guided=False, preferred=None):
    if preferred not in (None, 'site', 'blog', 'shop'):
        raise SystemExit('Unknown WordPress profile.')
    domain(host)
    if not re.fullmatch(r'[a-z]{2,3}(?:_[A-Z]{2})?', locale):
        raise SystemExit('Invalid locale.')
    pool, fpm, fpm_exe, module = preflight()
    email = admin_email(address if address is not None else input('WordPress administrator email: ').strip())
    os.umask(0o077)
    run('groupadd', '--system', GROUP)
    run('useradd', '--system', '--user-group', '--home-dir', str(BASE / 'private'),
        '--shell', '/usr/sbin/nologin', '--no-create-home', USER)
    grant_name = DB.replace('_', r'\_')  # GRANT treats '_' as a one-character wildcard.
    sql(f"CREATE DATABASE {DB} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
        f"CREATE USER '{USER}'@'localhost' IDENTIFIED VIA unix_socket;"
        f"GRANT ALL ON `{grant_name}`.* TO '{USER}'@'localhost';")
    directory(ETC, 0o751, group=USER)
    directory(WORKER, 0o755)
    directory(BASE, 0o711)
    directory(BASE / 'private', 0o700, USER, USER)
    directory(BASE / 'data', 0o751, USER, USER)
    directory(BASE / 'data/public', 0o755, USER, USER)
    directory(BASE / 'gate', 0o755, USER, USER)
    directory(BASE / 'bridge', 0o750, group=GROUP)
    directory(BASE / 'bridge/inbox', 0o2770, group=GROUP)
    directory(BASE / 'bridge/status', 0o2750, USER, GROUP)
    user = 'editor_' + secrets.token_hex(4)
    secret = secrets.token_urlsafe(30)
    config = dict(domain=host, locale=locale, user=user, email=email)
    if guided:
        config['verify_https'] = True
    create(ETC / 'site.json', json.dumps(config), 0o640, group=USER)
    create(ETC / 'first-login', f'https://{host}/wp-admin/\n{user}\n{secret}\n', 0o600)
    create(BASE / 'private/password', secret, 0o600, USER, USER)
    create(BASE / 'data/wp-config.php', wp_config(host), 0o600, USER, USER)
    status = dict(domain=host, revision=1, profile=None, installed=False, live=False,
                  version='', commerce='', backup=0, failed=False)
    if preferred:
        status['preferred'] = preferred
    create(BASE / 'bridge/status/status.json', json.dumps(status), 0o640, USER, GROUP)
    create(WORKER / 'worker.py', module.read_text(encoding='utf8'))
    create(ETC / 'Caddyfile', caddy(host), 0o644)
    create(pool, php_pool())
    create(SYSTEM / 'oceanohub-wp.service', service())
    create(SYSTEM / 'oceanohub-wp.path', WATCH)
    drop = SYSTEM / 'oceanohub.service.d'
    if not drop.exists():
        directory(drop, 0o755)
    create(drop / 'wordpress.conf', DROPIN)
    run(fpm_exe, '-t')
    run('systemctl', 'daemon-reload')
    run('systemctl', 'reload', fpm)
    run('systemctl', 'enable', '--now', 'oceanohub-wp.path')
    run('systemctl', 'restart', 'oceanohub.service')
    if not guided:
        print('Prepared. Merge /etc/oceanohub-wp/Caddyfile into Caddy, validate, then reload.')
    print('Open WordPress in the private dashboard. See docs/WORDPRESS.md.')


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('hostname', type=domain)
    cli.add_argument('--locale', default='en_US')
    mode = cli.add_mutually_exclusive_group()
    mode.add_argument('--print-caddy', action='store_true', help='Print an example block without changing anything')
    mode.add_argument('--check', action='store_true', help='Check prerequisites without creating accounts or files')
    args = cli.parse_args()
    if args.print_caddy:
        print(caddy(args.hostname))
    elif args.check:
        preflight()
        print('Prerequisites checked. Review the hostname and Caddy config before installing.')
    else:
        prepare(args.hostname, args.locale)
