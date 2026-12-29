"""Offline WordPress tests. Never contact WordPress.org, systemd, a real DB or an existing panel."""
import contextlib
import io
import json
import os
from pathlib import Path
import secrets
import subprocess
import sys
import tarfile
import tempfile
import unittest
from unittest.mock import MagicMock, patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'deploy'))
from wordpress import setup, worker

DOMAIN = 'blog.meusite.com.br'


class WordPressTests(unittest.TestCase):
    def setUp(self):
        self.stack = contextlib.ExitStack()
        self.addCleanup(self.stack.close)
        self.base = Path(self.stack.enter_context(tempfile.TemporaryDirectory()))
        for part in ['private', 'bridge/status', 'bridge/inbox', 'data/public', 'gate']:
            (self.base / part).mkdir(parents=True)
        self.cfg = dict(domain=DOMAIN, user='editor_test', email='editor@example.net', locale='pt_BR')
        self.job = worker.Worker(self.base, self.cfg)
        self.job.save(worker.initial(DOMAIN))
        # High or low disk space on the host should not change an offline test.
        space = self.stack.enter_context(patch.object(worker.shutil, 'disk_usage'))
        space.return_value.free = 1024**3
        self.space = space.return_value
        self.initial = self.job.private / 'password'
        self.initial.write_text(secrets.token_urlsafe(24))
        self.lines = self.stack.enter_context(contextlib.redirect_stdout(io.StringIO()))

    def state(self):
        return json.loads(self.job.status.read_bytes())

    def issue(self, command, **change):
        ticket = dict(revision=self.state()['revision'], command=command)
        ticket.update(change)
        self.job.ticket.write_text(json.dumps(ticket))
        self.job.run()
        self.assertFalse(self.job.ticket.exists())
        return self.state()

    def installed(self):
        self.job.save(dict(worker.initial(DOMAIN), installed=True, profile='blog', version='7.2'))

    def test_inputs_socket_and_php_paths(self):
        self.assertEqual(setup.domain(DOMAIN.upper()), DOMAIN)
        for host in ('example.org', '127.0.0.1', 'blog.test', 'foo.com:3420', '../x.org',
                     'site.com {', 'x.io\nfoo.io', 'https://ab.com', '--option.com', 'bad..com'):
            with self.assertRaises(ValueError):
                setup.caddy(host)
        with self.assertRaises(SystemExit):
            setup.prepare(DOMAIN, 'pt_BR --flag')
        self.assertEqual(setup.php_paths('8.3'), (
            Path('/etc/php/8.3/fpm/pool.d/oceanohub-wp.conf'), 'php8.3-fpm', '/usr/sbin/php-fpm8.3'))
        block = setup.caddy(DOMAIN)
        self.assertIn('unix//run/php/oceanohub-wp.sock', block)
        self.assertIn('handle @ready', block)
        self.assertIn('respond "Offline" 503', block)
        self.assertNotIn('3420', block)
        pool = setup.php_pool()
        for line in ['listen = /run/php/oceanohub-wp.sock', 'pm = ondemand', 'listen.mode = 0600']:
            self.assertIn(line, pool)
        self.assertIn('User=oceano-wp', setup.service())
        self.assertIn('NoNewPrivileges=yes', setup.service())
        self.assertIn('PathExists=/var/lib/oceanohub-wp/bridge/inbox/request.json', setup.WATCH)
        self.assertIn('OCEANO_WORDPRESS=/var/lib/oceanohub-wp/bridge', setup.DROPIN)
        config = setup.wp_config(DOMAIN)
        self.assertIn("define('DB_PASSWORD', '');", config)
        self.assertIn("define('DISALLOW_FILE_EDIT', true);", config)
        self.assertNotEqual(config, setup.wp_config(DOMAIN))

    def test_only_attach_to_an_available_compatible_panel(self):
        for code, data, mime, accepted in [
            (200, b'null', 'application/json; charset=utf-8', True),
            (200, b'{}', 'application/json', False),
            (200, b'null', 'text/html', False),
            (302, b'', 'text/html', False),
            (404, b'', 'text/plain', False),
        ]:
            with patch.object(setup.http.client, 'HTTPConnection') as conn:
                response = conn.return_value.getresponse.return_value
                response.status = code
                response.read.return_value = data
                response.getheader.return_value = mime
                if accepted:
                    setup.check_panel()
                else:
                    with self.assertRaises(SystemExit):
                        setup.check_panel()
                conn.assert_called_once_with('127.0.0.1', 3420, timeout=5)
                conn.return_value.request.assert_called_once_with('GET', '/wordpress')
                conn.return_value.close.assert_called_once()

    def test_preparation_is_separate_and_does_not_reload_caddy(self):
        # Simulate file ownership and external services only. All writes stay in a new temporary VM layout.
        root = self.base / 'vm'
        etc, system, pool = root / 'etc/wp', root / 'system', root / 'fpm/wp.conf'
        for directory in (etc.parent, system, pool.parent):
            directory.mkdir(parents=True)
        source = Path(worker.__file__)
        with contextlib.ExitStack() as st:
            st.enter_context(patch.multiple(setup, BASE=root / 'wp', SYSTEM=system, ETC=etc, WORKER=root / 'worker'))
            st.enter_context(patch.object(setup, 'preflight', return_value=(
                pool, 'php8.3-fpm', '/usr/sbin/php-fpm8.3', source)))
            st.enter_context(patch.object(setup.shutil, 'chown', create=True))
            st.enter_context(patch.object(setup.os, 'umask'))
            st.enter_context(patch('builtins.input', return_value='editor@example.net'))
            run = st.enter_context(patch.object(setup, 'run'))
            sql = st.enter_context(patch.object(setup, 'sql'))
            setup.prepare(DOMAIN, 'pt_BR')
            status = setup.BASE / 'bridge/status/status.json'
            self.assertEqual(json.loads(status.read_bytes()), worker.initial(DOMAIN))
            self.assertFalse((setup.BASE / 'gate/online').exists())
            self.assertEqual((setup.WORKER / 'worker.py').read_bytes(), source.read_text(encoding='utf8').encode())
            self.assertIn('Environment=OCEANO_WORDPRESS=', (system / 'oceanohub.service.d/wordpress.conf').read_text())
            login = (etc / 'first-login').read_text().splitlines()
            self.assertEqual(login[0], 'https://' + DOMAIN + '/wp-admin/')
            self.assertEqual(login[2], (setup.BASE / 'private/password').read_text())
            for public in (status, etc / 'site.json', etc / 'Caddyfile', pool):
                self.assertNotIn(login[2], public.read_text())
            if os.name == 'posix':
                for path in (etc / 'first-login', setup.BASE / 'private/password', setup.BASE / 'data/wp-config.php'):
                    self.assertEqual(path.stat().st_mode & 0o777, 0o600)
            args = [c.args for c in run.call_args_list]
            self.assertIn(('/usr/sbin/php-fpm8.3', '-t'), args)
            self.assertIn(('systemctl', 'reload', 'php8.3-fpm'), args)
            self.assertFalse(any('caddy' in str(a) for a in args))
            grant = sql.call_args.args[0]
            self.assertIn(r'oceanohub\_wordpress', grant)
            self.assertIn('IDENTIFIED VIA unix_socket', grant)
            self.assertNotIn('ON *.*', grant)

    def test_reject_malformed_and_unexpected_jobs(self):
        with patch.object(self.job, 'apply') as apply:
            for payload in (b'[]', b'{', b'a'*257, b'{"command":"shop","revision":true}'):
                self.job.ticket.write_bytes(payload)
                self.job.run()
                self.assertFalse(self.job.ticket.exists())
            self.issue('site', arg='--extra')
            self.issue('blog', revision=0)
            self.issue('resume')
            self.issue('other')
            self.assertEqual(self.state(), worker.initial(DOMAIN))
            apply.assert_not_called()

    @unittest.skipUnless(os.name == 'posix', 'Linux file types')
    def test_refuse_linked_tickets_and_fifo(self):
        real = self.base / 'other'
        real.write_text('{"command":"blog","revision":1}')
        with patch.object(self.job, 'apply') as apply:
            self.job.ticket.symlink_to(real)
            self.job.run()
            os.link(real, self.job.ticket)
            self.job.run()
            os.mkfifo(self.job.ticket)
            self.job.run()
            self.assertTrue(real.exists())
            self.assertFalse(self.job.ticket.exists())
            apply.assert_not_called()

    def test_load_password_by_stdin_and_keep_errors_private(self):
        pwd = self.initial.read_text()
        with patch.object(worker.subprocess, 'run', return_value=MagicMock(returncode=1)) as run:
            with self.assertRaises(worker.JobError) as err:
                self.job.wp('core', 'install', '--prompt=admin_password', password=pwd)
            self.assertNotIn(pwd, str(err.exception))
            self.assertNotIn(pwd, ' '.join(run.call_args.args[0]))
            self.assertEqual(run.call_args.kwargs['input'], pwd+'\n')
            self.assertEqual(run.call_args.kwargs['stderr'], subprocess.DEVNULL)
        with patch.object(self.job, 'apply', side_effect=OSError(pwd)):
            self.assertTrue(self.issue('site')['failed'])
        self.assertNotIn(pwd, self.lines.getvalue())
        self.assertNotIn(pwd, self.job.status.read_text())

    def test_retry_same_profile_and_keep_closed_until_resume(self):
        secret = self.initial.read_text()
        config = self.cfg

        def wp(*args, **options):
            action = args[:2]
            if action == ('core', 'is-installed') and options.get('optional'):
                return False
            if action == ('core', 'install'):
                self.assertEqual(options['password'], secret)
                self.assertIn('--skip-email', args)
            if action == ('option', 'get'):
                return 'https://' + config['domain']
            if action == ('core', 'version'):
                return '7.2'
            if action == ('plugin', 'is-installed'):
                return False
            if action == ('plugin', 'is-active'):
                return True
            if action == ('plugin', 'get'):
                return '11.4.1'
            return ''

        with patch.object(self.job, 'wp', side_effect=RuntimeError('offline')):
            failure = self.issue('shop')
            self.assertTrue(failure['failed'])
            self.assertFalse(failure['installed'])
            self.assertTrue(self.initial.is_file())
            self.assertEqual(self.issue('blog'), failure)
        with patch.object(self.job, 'wp', side_effect=wp) as calls:
            state = self.issue('shop')
            self.assertTrue(state['installed'])
            self.assertEqual(state['commerce'], '11.4.1')
            self.assertFalse(state['live'] or state['failed'] or self.job.gate.exists())
            self.assertFalse(self.initial.exists())
            args = [call.args for call in calls.call_args_list]
            self.assertIn(('language', 'core', 'install', 'pt_BR', '--activate'), args)
            self.assertIn('Optional WordPress translation unavailable', self.lines.getvalue())
            self.assertIn(('language', 'plugin', 'install', 'woocommerce', 'pt_BR'), args)
            self.assertIn(('option', 'update', 'woocommerce_allow_tracking', 'no'), args)
            self.assertIn(('option', 'update', 'woocommerce_coming_soon', 'yes'), args)
            self.assertLess(args.index(('plugin', 'verify-checksums', 'woocommerce')),
                            args.index(('plugin', 'activate', 'woocommerce')))
            self.assertEqual(self.issue('site'), state)
            self.assertTrue(self.issue('resume')['live'])
            self.assertTrue(self.job.gate.is_file())
            self.assertFalse(self.issue('pause')['live'])
            self.assertFalse(self.job.gate.exists())
            self.assertFalse(self.issue('check')['failed'])
            self.assertNotIn(secret, self.job.status.read_text())
        with patch.object(self.job, 'inspect', side_effect=OSError()):
            state = self.issue('resume')
            self.assertTrue(state['failed'])
            self.assertFalse(state['live'] or self.job.gate.exists())

    def test_do_not_adopt_existing_files_or_start_on_a_full_disk(self):
        with patch.object(self.job, 'wp') as wp:
            marker = self.job.site / 'index.html'
            marker.write_text('old')
            self.assertTrue(self.issue('site')['failed'])
            self.assertEqual(marker.read_text(), 'old')
            marker.unlink()
            self.space.free = 123
            self.assertTrue(self.issue('blog')['failed'])
            self.assertIsNone(self.state()['profile'])
            wp.assert_not_called()

    def test_backup_layout_limit_and_pause_without_free_space(self):
        self.installed()
        content = self.job.site / 'wp-content'
        content.mkdir()
        (content / 'file.txt').write_text('keep')
        (self.job.site.parent / 'wp-config.php').write_text('private')
        folder = self.job.private / 'backups'
        with patch.object(self.job, 'dump', side_effect=lambda p: p.write_bytes(b'USE db;')):
            with patch.object(worker.time, 'time', return_value=12345):
                self.assertEqual(self.issue('backup')['backup'], 12345)
                self.assertTrue(self.issue('backup')['failed'])
            with tarfile.open(folder / '12345.tar.gz') as archive:
                self.assertEqual(set(archive.getnames()), {'wordpress.sql','wp-content','wp-content/file.txt'})
                self.assertEqual(archive.extractfile('wp-content/file.txt').read(), b'keep')
                self.assertEqual(archive.extractfile('wordpress.sql').read(), b'USE db;')
            for n in (12346, 12347):
                (folder / f'{n}.tar.gz').write_bytes(b'saved')
            state = self.issue('backup')
            self.assertTrue(state['failed'])
            self.assertEqual(state['backup'], 12345)
            self.assertEqual(len(list(folder.iterdir())), 3)
        self.job.gate.touch()
        self.job.save(dict(state, live=True))
        self.space.free = 12
        self.assertFalse(self.issue('pause')['live'])
        self.assertEqual((content / 'file.txt').read_text(), 'keep')

    def test_guided_site_recloses_on_tls_failure(self):
        self.cfg['verify_https'] = True
        self.installed()
        with patch.object(self.job, 'inspect'), patch.object(worker, 'local_https') as verify:
            verify.return_value = False
            state = self.issue('resume')
            self.assertTrue(state['failed'])
            self.assertFalse(state['https'] or self.job.gate.exists())
            verify.side_effect = [True, False]
            self.assertFalse(self.issue('resume')['live'])
            self.assertFalse(self.job.gate.exists())
            verify.side_effect = [True, True]
            state = self.issue('resume')
            self.assertTrue(state['live'] and state['https'])
            self.assertNotIn('https', self.issue('pause'))

    def test_resuming_after_interruption_closes_gate_before_a_failed_check(self):
        self.installed()
        self.job.gate.write_bytes(b'1')
        with patch.object(self.job, 'inspect', side_effect=worker.JobError('failed check')):
            state = self.issue('resume')
        self.assertTrue(state['failed'])
        self.assertFalse(state['live'] or self.job.gate.exists())

    def test_failed_backup_does_not_publish_partial_archive(self):
        self.installed()
        with patch.object(self.job, 'dump', side_effect=subprocess.TimeoutExpired('dump', 1)):
            self.assertTrue(self.issue('backup')['failed'])
        self.assertEqual(list((self.job.private / 'backups').iterdir()), [])
        self.assertEqual(self.state()['backup'], 0)


if __name__ == '__main__':
    unittest.main(verbosity=2)
