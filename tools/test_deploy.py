"""Offline tests, run from the project root with python3 tools/test_deploy.py."""
from contextlib import ExitStack
import hashlib
import io
from pathlib import Path
import sys
import tarfile
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'deploy'))
import install
import check
import prepare


class Deployment(unittest.TestCase):
    def setUp(self):
        self.stack = ExitStack()
        self.addCleanup(self.stack.close)
        self.base = Path(self.stack.enter_context(tempfile.TemporaryDirectory()))
        self.app = self.base / 'app'
        self.data = self.base / 'data'
        self.unit = self.base / 'unit'
        self.stage = self.base / 'staging'
        self.stage.mkdir()
        for key, val in [('APP', self.app), ('STATE', self.data), ('UNIT', self.unit)]:
            self.stack.enter_context(patch.object(install, key, val))
        self.run = self.stack.enter_context(patch.object(install, 'run'))
        self.stack.enter_context(patch.object(install, 'initialize'))
        self.start = self.stack.enter_context(patch.object(install, 'start'))

    def previous(self):
        self.data.mkdir()
        (self.data / 'admin.key').write_text('unchanged')
        self.app.mkdir()
        (self.app / '.community').touch()
        (self.app / 'version').write_text('previous')
        (self.stage / 'version').write_text('new')
        self.unit.write_text('previous unit')

    def test_upgrade(self):
        self.previous()
        install.switch(self.stage, None)
        self.assertEqual((self.app / 'version').read_text(), 'new')
        self.assertEqual((self.data / 'admin.key').read_text(), 'unchanged')
        self.assertFalse(list(self.base.glob('.oceanohub-previous-*')))

    def test_failing_upgrade_restores_program_and_unit(self):
        self.previous()
        self.start.side_effect = [RuntimeError('health check failed'), None]
        with self.assertRaisesRegex(RuntimeError, 'health check failed'):
            install.switch(self.stage, None)
        self.assertEqual((self.app / 'version').read_text(), 'previous')
        self.assertEqual(self.unit.read_text(), 'previous unit')
        self.assertEqual((self.data / 'admin.key').read_text(), 'unchanged')
        self.assertEqual(self.start.call_count, 2)
        self.assertFalse(list(self.base.glob('.oceanohub-previous-*')))

    def test_no_stop_during_write(self):
        self.previous()
        (self.data / 'writer.lock').touch()
        with self.assertRaises(SystemExit):
            install.switch(self.stage, None)
        self.run.assert_not_called()

    def test_unknown_destination(self):
        self.app.mkdir()
        with self.assertRaises(SystemExit):
            install.preflight()
        self.run.assert_not_called()

    def test_port_conflict(self):
        with patch.object(install.socket, 'socket') as socket:
            socket.return_value.__enter__.return_value.bind.side_effect = OSError()
            with self.assertRaisesRegex(SystemExit, '3420'):
                install.preflight()
        self.run.assert_not_called()

    def test_offline(self):
        stem = 'node-v24.11.0-linux-arm64'
        archive = self.base / (stem + '.tar.xz')
        out = self.base / 'node'
        with tarfile.open(archive, 'w:xz') as tar:
            for name in ['other', stem + '/bin/node']:
                entry = tarfile.TarInfo(name)
                entry.size = 4
                tar.addfile(entry, io.BytesIO(b'test'))
        expected = hashlib.sha256(archive.read_bytes()).hexdigest()
        for digest, arch in [('0'*64, 'arm64'), (expected, 'x64')]:
            with self.assertRaises(SystemExit):
                install.extract(archive, digest, arch, out)
            self.assertFalse(out.exists())
        install.extract(archive, expected, 'arm64', out)
        self.assertEqual(out.read_bytes(), b'test')
        self.assertFalse((self.base / 'other').exists())

    def test_domain(self):
        self.assertEqual(check.hostname('MINHA-LOJA.com.br'), 'minha-loja.com.br')
        for value in ['localhost', 'site.test', 'site.example.org', '127.0.0.1', 'site.com/abc',
                      'https://site.com', 'site.com:443', 'a..br', 'a b.br', 'a' * 64 + '.br']:
            with self.assertRaises(ValueError):
                check.hostname(value)

    def test_offline_package_uses_only_public_files(self):
        runtime = self.base / 'node-v24.11.0-linux-x64.tar.xz'
        runtime.write_bytes(b'fake-runtime')
        sha = hashlib.sha256(runtime.read_bytes()).hexdigest()
        artifact = prepare.build('x64', runtime, sha, self.base)
        with self.assertRaises(SystemExit):
            prepare.build('x64', runtime, sha, self.base)
        with tarfile.open(artifact) as tar:
            self.assertEqual(len(tar.getnames()), len(prepare.INCLUDE) + 2)
            for item in tar:
                self.assertTrue(item.isfile())
                self.assertTrue(item.name.startswith('oceanohub-community/'))
                self.assertNotIn('..', item.name)
                self.assertNotIn('.oceano', item.name)
                self.assertNotIn('admin.key', item.name)
                if item.name.endswith('SHA256SUMS'):
                    (self.base / 'runtime').mkdir()
                    (self.base / 'runtime' / 'SHA256SUMS').write_bytes(tar.extractfile(item).read())
        self.assertEqual(install.bundled(self.base, 'x64'), (self.base / 'runtime' / runtime.name, sha))
        with self.assertRaises(SystemExit):
            install.bundled(self.base, 'arm64')
        (self.base / 'runtime' / 'SHA256SUMS').write_text(sha + ' ../' + runtime.name)
        with self.assertRaises(SystemExit):
            install.bundled(self.base, 'x64')

    def test_public_check(self):
        responses = [(200, b'ok', ''), (200, b'{"node":"v24"}', ''), (200, b'OceanoHub', ''),
                     (200, b'hello', '')] + [(404, b'', '')]*4 + [(308, b'', 'https://meusite.com.br/')]
        with patch.object(check, 'read', side_effect=responses + [(200, b'other', '')]):
            with self.assertRaisesRegex(ValueError, 'HTTPS'):
                check.verify('meusite.com.br')
        with patch.object(check, 'read', side_effect=responses + [(200, b'hello', ''), (404, b'', '')]):
            self.assertEqual(check.verify('meusite.com.br'), hashlib.sha256(b'hello').hexdigest())


if __name__ == '__main__':
    unittest.main(verbosity=2)
