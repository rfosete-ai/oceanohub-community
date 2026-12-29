"""No cloud requests or provisioning. All writes target a temporary test tree."""
import contextlib
import io
from pathlib import Path
import socket
import subprocess
import tempfile
import unittest
from unittest.mock import patch, call

import install
from wordpress import guided, setup, worker

DOMAIN = 'blog.meusite.com.br'


class GuidedTests(unittest.TestCase):
    def setUp(self):
        self.stack = contextlib.ExitStack()
        self.addCleanup(self.stack.close)
        self.tmp = Path(self.stack.enter_context(tempfile.TemporaryDirectory())).resolve()
        self.out = self.stack.enter_context(contextlib.redirect_stdout(io.StringIO()))

    def test_requirements_and_dns(self):
        guided.capacity('blog', 900 * 1024, 4 * 1024**3)
        for args in [('shop', 1024 * 1024, 8 * 1024**3), ('site', 2 * 1024**2, 300)]:
            with self.assertRaises(SystemExit):
                guided.capacity(*args)
        for locale in ('', 'en;true', 'pt_BR --test', 'pt\n'):
            with self.assertRaises(ValueError):
                guided.valid_locale(locale)
        for addresses in ([], ['::1'], ['127.0.0.1'], ['10.0.0.1'], ['169.254.169.254'],
                          ['8.8.8.8', 'fd00::1'], ['224.0.0.1']):
            with patch.object(socket, 'getaddrinfo', return_value=[(0,0,0,0,(ip,443)) for ip in addresses]):
                with self.assertRaises(SystemExit):
                    guided.check_dns(DOMAIN)
        with patch.object(socket, 'getaddrinfo', return_value=[(0,0,0,0,('1.1.1.1',443))]):
            self.assertEqual(guided.check_dns(DOMAIN), '1.1.1.1')

    def test_refuse_existing_files_before_packages(self):
        with patch.object(setup, 'BASE', self.tmp), self.assertRaisesRegex(SystemExit, 'Existing server'):
            guided.fresh()

    def test_only_reviewed_files_are_installed(self):
        install.copy_wordpress_tools(self.tmp)
        target = self.tmp / 'wordpress'
        self.assertEqual({path.name for path in target.iterdir()}, {'guided.py', 'setup.py', 'worker.py'})
        self.assertEqual((target / 'guided.py').read_bytes(), Path(guided.__file__).read_bytes())

    def test_checksum_mismatch_never_installs_wp_cli(self):
        wp = self.tmp / 'wp'
        def fake_curl(*args):
            self.assertEqual(args[-1], guided.WP_CLI)
            Path(args[-2]).write_bytes(b'invalid')
        with patch.object(setup, 'WP', wp), patch.object(setup, 'run', side_effect=fake_curl):
            with self.assertRaisesRegex(SystemExit, 'checksum'):
                guided.wp_cli()
        self.assertFalse(wp.exists())

    def test_caddy_rejects_a_changed_site_and_restores_an_unsuccessful_reload(self):
        path = self.tmp / 'Caddyfile'
        original = b'original\n'
        path.write_bytes(original)
        with patch.object(guided, 'CADDY', path), patch.object(setup, 'run') as run:
            with patch.object(guided, 'stock_caddy', return_value=b'another site'):
                with self.assertRaisesRegex(SystemExit, 'changed'):
                    guided.activate_caddy(original)
            self.assertEqual(path.read_bytes(), original)
            with patch.object(guided, 'stock_caddy', return_value=original):
                run.side_effect = ['', subprocess.CalledProcessError(1, 'reload'), '']
                with self.assertRaises(subprocess.CalledProcessError):
                    guided.activate_caddy(original)
                self.assertEqual(path.read_bytes(), original)
                self.assertEqual(run.call_args, call('systemctl', 'reload', 'caddy.service'))
                run.side_effect = None
                guided.activate_caddy(original)
                self.assertEqual(path.read_bytes(), guided.IMPORT)

    def test_local_tls_only_targets_loopback_and_verifies_the_name_and_gate(self):
        with patch.object(worker.ssl, 'create_default_context') as context, \
                patch.object(worker.socket, 'create_connection') as connect, \
                patch.object(worker.http.client, 'HTTPConnection') as http:
            response = http.return_value.getresponse.return_value
            response.status = 503
            response.getheader.return_value = 'closed'
            self.assertTrue(worker.local_https(DOMAIN, live=False))
            connect.assert_called_once_with(('127.0.0.1', 443), timeout=8)
            self.assertEqual(context.return_value.wrap_socket.call_args.kwargs['server_hostname'], DOMAIN)
            response.getheader.return_value = ''
            self.assertFalse(worker.local_https(DOMAIN, live=False))
            response.status = 200
            self.assertTrue(worker.local_https(DOMAIN, live=True))
            self.assertFalse(worker.local_https(DOMAIN, live=False))
            context.return_value.wrap_socket.side_effect = worker.ssl.SSLError('not trusted')
            self.assertFalse(worker.local_https(DOMAIN, live=True))

    def test_login_retries_one_fpm_startup_failure_only(self):
        with patch.object(worker.ssl, 'create_default_context'), patch.object(worker.socket, 'create_connection'), \
                patch.object(worker.http.client, 'HTTPConnection') as http, patch.object(worker.time, 'sleep') as delay:
            from types import SimpleNamespace
            reply = lambda status: SimpleNamespace(status=status)
            response = http.return_value.getresponse
            response.side_effect = [reply(502), reply(200), reply(302), reply(503), reply(503)]
            self.assertTrue(worker.local_https(DOMAIN, live=True))
            delay.assert_called_once_with(0.5)
            self.assertFalse(worker.local_https(DOMAIN, live=True))
            self.assertFalse(worker.local_https(DOMAIN, live=True))
            self.assertEqual(response.call_count, 5)

    def test_only_opted_in_operator_can_provision(self):
        for operation in ['check_platform', 'fresh', 'check_dns', 'choose_packages', 'stock_caddy', 'wp_cli', 'activate_caddy']:
            self.stack.enter_context(patch.object(guided, operation))
        self.stack.enter_context(patch.object(setup, 'check_panel'))
        prepare = self.stack.enter_context(patch.object(setup, 'prepare'))
        prompt = self.stack.enter_context(patch('builtins.input'))
        args = [DOMAIN, '--profile', 'shop', '--locale', 'pt_BR']
        guided.main(args + ['--check'])
        prompt.assert_not_called()
        for answers in [['no'], ['OK', '--not-an-email']]:
            prompt.side_effect = answers
            with self.assertRaises(SystemExit):
                guided.main(args)
        guided.choose_packages.assert_not_called()
        prepare.assert_not_called()
        prompt.side_effect = ['OK', 'editor@example.net']
        guided.main(args)
        guided.choose_packages.assert_called_once_with()
        guided.activate_caddy.assert_called_once()
        prepare.assert_called_once_with(DOMAIN, 'pt_BR', address='editor@example.net', guided=True, preferred='shop')
        self.assertNotIn('editor@example.net', self.out.getvalue())

    def test_apt_never_removes_packages_or_configures_public_mysql(self):
        with patch.object(subprocess, 'run') as proc, patch.object(setup, 'run'), \
                patch.object(setup, 'sql', return_value='0.0.0.0'):
            with self.assertRaisesRegex(SystemExit, 'locally'):
                guided.choose_packages()
            args = proc.call_args.args[0]
            self.assertIn('--no-remove', args)
            self.assertIn('php-fpm', args)
            self.assertIn('php-opcache', args)
            self.assertNotIn('ftp', args)
