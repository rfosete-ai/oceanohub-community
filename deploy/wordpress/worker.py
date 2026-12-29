"""Single-job WordPress worker. Run as oceano-wp only, never as root."""
import contextlib
import http.client
import json
import os
from pathlib import Path
import re
import shutil
import socket
import ssl
import stat
import subprocess
import tarfile
import tempfile
import time

BASE = Path('/var/lib/oceanohub-wp')
CONFIG = Path('/etc/oceanohub-wp/site.json')
PROFILES = ('site', 'blog', 'shop')
DB = 'oceanohub_wordpress'
WP = '/usr/local/bin/wp'


def commit(path, content, mode=0o600):
    """Replace a file in the same filesystem. Publish the complete contents or nothing."""
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as temp:
        temp.write(content)
        temp.flush()
        os.fsync(temp.fileno())
    part = Path(temp.name)
    try:
        part.chmod(mode)
        part.replace(path)
        if os.name == 'posix':
            fd = os.open(path.parent, os.O_RDONLY | os.O_DIRECTORY)
            try:
                os.fsync(fd)
            finally:
                os.close(fd)
    finally:
        part.unlink(missing_ok=True)


def initial(domain):
    return dict(domain=domain, revision=1, profile=None, installed=False, live=False,
                version='', commerce='', backup=0, failed=False)


def read_ticket(path):
    fd = os.open(path, os.O_RDONLY | getattr(os, 'O_NONBLOCK', 0) | getattr(os, 'O_NOFOLLOW', 0))
    with os.fdopen(fd, 'rb') as stream:
        info = os.fstat(fd)
        if not stat.S_ISREG(info.st_mode) or info.st_size > 256 or info.st_nlink != 1:
            raise ValueError('bad ticket')
        ticket = json.loads(stream.read(257))
    if (not isinstance(ticket, dict) or set(ticket) != {'revision', 'command'}
            or type(ticket['revision']) is not int or not isinstance(ticket['command'], str)):
        raise ValueError('bad ticket')
    return ticket


def allowed(state, action):
    if not state['installed']:
        return action in PROFILES and state['profile'] in (None, action)
    return action in ('check', 'backup', 'pause' if state['live'] else 'resume')


class JobError(RuntimeError):
    """Only fixed step names belong in the service log, never CLI output."""


def local_https(domain, *, live):
    """Use the public certificate and SNI, but only connect to this VM on loopback."""
    # The first PHP-FPM child can still be starting. Retry a transient upstream
    # failure once, without following redirects or relaxing certificate checks.
    for attempt in range(2):
        connection = http.client.HTTPConnection('127.0.0.1', 443, timeout=8)
        try:
            with socket.create_connection(('127.0.0.1', 443), timeout=8) as sock:
                connection.sock = ssl.create_default_context().wrap_socket(sock, server_hostname=domain)
                connection.request('HEAD', '/wp-login.php' if live else '/',
                                   headers={'Host': domain, 'Connection': 'close'})
                response = connection.getresponse()
                if not live:
                    return response.status == 503 and response.getheader('X-Oceano-Gate') == 'closed'
                if response.status not in (502, 503) or attempt:
                    return response.status == 200
        except (OSError, ValueError, http.client.HTTPException):
            return False
        finally:
            connection.close()
        time.sleep(0.5)
    return False


class Worker:
    def __init__(self, base, config):
        self.base = base
        self.config = config
        self.private = base / 'private'
        self.site = base / 'data/public'
        self.gate = base / 'gate/online'
        self.ticket = base / 'bridge/inbox/request.json'
        self.status = base / 'bridge/status/status.json'

    def save(self, state):
        commit(self.status, json.dumps(state).encode(), 0o640)

    def wp(self, *args, password=None, optional=False):
        # No raw subprocess output is returned to the dashboard or printed to the journal.
        cmd = [WP, '--path=' + str(self.site), '--no-color', '--quiet', *args]
        result = subprocess.run(cmd, cwd=self.private, input=(password or '') + '\n',
                                text=True, encoding='utf-8', errors='replace', timeout=300,
                                stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, check=False)
        if optional:
            return result.returncode == 0
        if result.returncode != 0:
            raise JobError('wp-cli ' + args[0] + ' ' + args[1])
        return result.stdout.strip()

    def https(self, state, *, live):
        if self.config.get('verify_https'):
            state['https'] = local_https(self.config['domain'], live=live)
            if not state['https']:
                raise JobError('HTTPS verification failed')

    def inspect(self, state):
        self.wp('core', 'is-installed', '--skip-plugins', '--skip-themes')
        version = self.wp('core', 'version')
        self.wp('core', 'verify-checksums', '--locale=en_US')
        commerce = ''
        if self.wp('plugin', 'is-active', 'woocommerce', optional=True):
            commerce = self.wp('plugin', 'get', 'woocommerce', '--field=version')
            self.wp('plugin', 'verify-checksums', 'woocommerce')
        if state['profile'] == 'shop' and not commerce:
            raise JobError('WooCommerce inactive')
        for value in [version, commerce]:
            if value and not re.fullmatch(r'[0-9]+(?:[.][0-9]+){1,3}', value):
                raise ValueError('unexpected version')
        if not version:
            raise ValueError('no version')
        state.update(version=version, commerce=commerce)

    def install(self, profile, state):
        cfg = self.config
        initial_key = self.private / 'password'
        if not initial_key.is_file() or self.gate.exists():
            raise RuntimeError('installation already used')
        if self.site.is_symlink() or not self.site.is_dir():
            raise ValueError('invalid web root')
        if state['profile'] is None:
            if any(self.site.iterdir()):
                raise JobError('refusing to adopt an existing site')
            state['profile'] = profile
            self.save(state)
        if not (self.site / 'wp-settings.php').is_file():
            self.wp('core', 'download', '--locale=en_US', '--force')
        self.wp('core', 'verify-checksums', '--locale=en_US')
        if not self.wp('core', 'is-installed', optional=True):
            self.wp('core', 'install', '--url=https://' + cfg['domain'], '--title=' + cfg['domain'],
                    '--admin_user=' + cfg['user'], '--admin_email=' + cfg['email'],
                    '--skip-email', '--prompt=admin_password', password=initial_key.read_text().strip())
        # An interrupted first setup may be retried with the same profile only.
        if self.wp('option', 'get', 'home') != 'https://' + cfg['domain']:
            raise RuntimeError('unexpected WordPress address')
        for option, value in [('blog_public', '0'), ('default_comment_status', 'closed'),
                              ('default_ping_status', 'closed'), ('uploads_use_yearmonth_folders', '1')]:
            self.wp('option', 'update', option, value)
        if cfg['locale'] != 'en_US':
            if not self.wp('language', 'core', 'install', cfg['locale'], '--activate', optional=True):
                print('Optional WordPress translation unavailable. Retry in WP Admin.', flush=True)
        if profile == 'site':
            page_id = self.wp('post', 'list', '--post_type=page', '--name=home',
                              '--post_status=publish', '--field=ID')
            if not page_id:
                page_id = self.wp('post', 'create', '--post_type=page', '--post_name=home',
                                  '--post_status=publish', '--post_title=' + cfg['domain'], '--porcelain')
            if not re.fullmatch('[0-9]+', page_id):
                raise ValueError('invalid page')
            self.wp('option', 'update', 'page_on_front', page_id)
            self.wp('option', 'update', 'show_on_front', 'page')
        elif profile == 'blog':
            self.wp('option', 'update', 'show_on_front', 'posts')
        else:
            if not self.wp('plugin', 'is-installed', 'woocommerce', optional=True):
                self.wp('plugin', 'install', 'woocommerce')
            self.wp('plugin', 'verify-checksums', 'woocommerce')
            self.wp('option', 'update', 'woocommerce_allow_tracking', 'no')
            if cfg['locale'] != 'en_US':
                if not self.wp('language', 'plugin', 'install', 'woocommerce', cfg['locale'], optional=True):
                    print('Optional WooCommerce translation unavailable. Retry in WP Admin.', flush=True)
            self.wp('plugin', 'activate', 'woocommerce')
            self.wp('option', 'update', 'woocommerce_coming_soon', 'yes')
        self.inspect(state)
        # The operator explicitly opens access after DNS and TLS have been checked.
        state['installed'] = True
        state['live'] = False

    def dump(self, file):
        with file.open('xb') as out:
            subprocess.run(['/usr/bin/mariadb-dump', '--no-defaults', '--protocol=socket',
                            '--single-transaction', '--quick', '--skip-lock-tables', DB],
                           check=True, timeout=300, stdin=subprocess.DEVNULL,
                           stdout=out, stderr=subprocess.DEVNULL)
        if file.stat().st_size < 100:
            raise RuntimeError('empty dump')

    def backup(self, state):
        target = self.private / 'backups'
        target.mkdir(mode=0o700, exist_ok=True)
        if target.is_symlink() or self.site.is_symlink():
            raise ValueError('unsafe directory')
        if len(list(target.glob('*.tar.gz'))) >= 3:
            raise JobError('move existing copies off the VM first')
        timestamp = int(time.time())
        archive = target / (str(timestamp) + '.tar.gz')
        if archive.exists():
            raise JobError('backup already exists')
        with tempfile.TemporaryDirectory(dir=target) as tmp:
            sql = Path(tmp) / 'wordpress.sql'
            self.dump(sql)
            temp = Path(tmp) / 'site.tar.gz'
            def regular(info):
                if not (info.isdir() or info.isfile()):
                    raise RuntimeError('unsupported file in site')
                return info
            with tarfile.open(temp, 'x:gz', compresslevel=3, dereference=False) as tar:
                tar.add(sql, arcname='wordpress.sql', filter=regular)
                tar.add(self.site / 'wp-content', arcname='wp-content', filter=regular)
            with tarfile.open(temp, 'r:gz') as tar:
                if not tar.getmember('wordpress.sql').size or not tar.getmember('wp-content').isdir():
                    raise RuntimeError('backup verification failed')
            temp.chmod(0o600)
            temp.rename(archive)
        state['backup'] = timestamp

    def apply(self, action, state):
        if action == 'pause':
            self.gate.unlink(missing_ok=True)
            state.pop('https', None)
        elif action == 'resume':
            # If the previous job stopped between opening and saving status,
            # restore the paused state before validating the site again.
            self.gate.unlink(missing_ok=True)
            self.inspect(state)
            self.https(state, live=False)
            commit(self.gate, b'1\n', 0o644)
            try:
                self.https(state, live=True)
            except Exception:
                self.gate.unlink(missing_ok=True)
                raise
        elif action == 'check':
            self.inspect(state)
            self.https(state, live=state['live'])
        elif action == 'backup':
            self.backup(state)
        elif action in PROFILES:
            self.install(action, state)
            if self.config.get('verify_https'):
                state['https'] = local_https(self.config['domain'], live=False)
        else:
            raise ValueError('unknown operation')

    def run(self):
        if not os.path.lexists(self.ticket):
            return
        state = json.loads(self.status.read_bytes())
        if state['domain'] != self.config['domain']:
            raise ValueError('configuration mismatch')
        try:
            job = read_ticket(self.ticket)
        except (OSError, TypeError, ValueError):
            self.ticket.unlink(missing_ok=True)
            return
        action = job['command']
        if job['revision'] != state['revision'] or not allowed(state, action):
            self.ticket.unlink(missing_ok=True)
            return
        try:
            if action in (*PROFILES, 'backup') and shutil.disk_usage(self.base).free < 512 * 1024**2:
                raise JobError('insufficient free space')
            self.apply(action, state)
            state['failed'] = False
        except Exception as error:
            state['failed'] = True
            reason = str(error) if isinstance(error, JobError) else type(error).__name__
            print('WordPress job failed', action, reason, flush=True)
        state['live'] = state['installed'] and self.gate.is_file()
        state['revision'] += 1
        self.save(state)
        self.ticket.unlink(missing_ok=True)
        if state['installed']:
            with contextlib.suppress(OSError):
                (self.private / 'password').unlink()


if __name__ == '__main__':
    import pwd
    if os.geteuid() != pwd.getpwnam('oceano-wp').pw_uid or os.geteuid() == 0:
        raise SystemExit('Use the dedicated systemd unit.')
    os.umask(0o022)
    Worker(BASE, json.loads(CONFIG.read_bytes())).run()
