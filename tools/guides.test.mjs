import test from 'node:test'
import { languages, guidePath, direction } from '../src/language.mjs'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = path => readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n')
const files = readdirSync(resolve(root, 'docs/cloud')).filter(f => f.endsWith('.md') && f !== 'README.md')
const readmes = Object.keys(languages).map(code => {
  if (code === 'en') return 'README.md'
  if (code === 'pt-BR') return 'README.pt-BR.md'
  return 'docs/readme/README.' + code + '.md'
})
const guide = read('docs/NUVEM.md')
const index = read('docs/cloud/README.md')
const shell = md => [...md.matchAll(/```sh\n([\s\S]*?)\n```/g)].map(m => m[1])
const proxy = md => md.match(/```caddyfile\n([\s\S]*?)\n```/)?.[1]

test('o índice lista todos os guias e as duas nuvens', () => {
  assert(files.includes('en.md'))
  for (const file of ['../NUVEM.md', ...files]) {
    for (const fragment of ['', '#google-cloud', '#oracle-cloud']) {
      assert(index.includes('](' + file + fragment + ')'), file + fragment)
    }
  }
})

test('os guias mantêm os mesmos comandos de instalação e o painel privado', () => {
  const [arm, x64, oracle, google, hash, setup, , tunnelOracle, tunnelGoogle, caddy, check] = shell(guide)
  assert.match(arm, /--arch arm64/)
  assert.match(x64, /--arch x64/)
  assert.match(oracle, /linux-arm64/)
  assert.match(google, /linux-x64/)
  assert.match(google, /--tunnel-through-iap/)
  assert.match(tunnelGoogle, /--tunnel-through-iap/)
  for (const tunnel of [tunnelGoogle, tunnelOracle]) {
    for (const port of [3420, 8080]) assert(tunnel.includes('-L 127.0.0.1:' + port + ':127.0.0.1:' + port))
  }
  assert.match(proxy(guide), /reverse_proxy 127\.0\.0\.1:8080/)
  assert(!proxy(guide).includes('3420'))
  assert.match(caddy, /caddy validate/)
  assert.match(check, /--domain/)
  const expected = ['gcloud init\n' + x64 + '\n' + google, arm + '\n' + oracle, hash, setup, tunnelGoogle, tunnelOracle]
  for (const file of files) {
    const doc = read('docs/cloud/' + file)
    assert.deepEqual(shell(doc), expected, file)
    assert.equal(proxy(doc), proxy(guide), file)
    assert.equal((doc.match(/^## [1-5]\. /gm) ?? []).length, 5, file)
    for (const text of ['us-central1', 'us-east1', 'us-west1', '35.235.240.0/20', 'pd-standard',
      'VM.Standard.A1.Flex', '1 500 OCPU·h', '9 000 GB·h', 'PAYG',
      'sudo cat /var/lib/oceanohub/admin.key', 'index.html', 'Nova publicação', 'Ativar',
      'oceanohub-planner.html', 'https://cloud.google.com/free', 'https://www.oracle.com/cloud/free/']) {
      assert(doc.includes(text), file + ' — ' + text)
    }
    assert.match(doc,/Cargo\.toml/)
    assert.match(doc,/CONTRIBUTING\.md/)
    assert.doesNotMatch(doc,/hub\.mjs|Node\.js|v0\.4\.0/)
    assert.doesNotMatch(doc, /\uFFFD|\u00a7|\bundefined\b|\^/)
  }
})

test('links locais, imagens e seções de instalação existem', () => {
  const paths = ['INSTALL.md','docs/TESTES.md','docs/FILES.md','docs/WORDPRESS.md','docs/GALERIA.md','docs/ARQUITETURA.md',...readmes, 'README.en.md','docs/COMPARE.md','ROADMAP.md', 'CONTRIBUTING.md', 'CHANGELOG.md', 'docs/NUVEM.md',
    'docs/cloud/README.md', 'deploy/profiles/README.md', ...files.map(file => 'docs/cloud/' + file)]
  for (const file of paths) {
    const dir = dirname(resolve(root, file))
    for (const [, path, anchor] of read(file).matchAll(/\]\(([^)#]*)(?:#([^)]+))?\)/g)) {
      if (/^https?:\/\//.test(path)) continue
      const dest = path ? resolve(dir, path) : resolve(root, file)
      const msg = file + ' → ' + path + (anchor ? '#' + anchor : '')
      assert(dest.startsWith(resolve(root) + sep) && existsSync(dest), msg)
      if (anchor) {
        const md = read(dest)
        const headings = [...md.matchAll(/^#+ (.+)$/gm)].map(m =>
          m[1].toLowerCase().replace(/[^\p{Letter}\p{Number} _-]/gu, '').replace(/ /g, '-'))
        assert(md.includes('id="' + anchor + '"') || headings.includes(decodeURIComponent(anchor)), msg)
      }
    }
  }
})

test('os dois perfis começam pequenos e sem IP público', () => {
  const google = JSON.parse(read('deploy/profiles/google-e2.json'))
  assert.equal(google['--machine-type'], 'e2-micro')
  assert.equal(google['--provisioning-model'], 'STANDARD')
  assert.equal(google['--image-family'], 'ubuntu-2404-lts-amd64')
  assert.equal(google['--image-project'], 'ubuntu-os-cloud')
  assert.equal(google['--boot-disk-type'], 'pd-standard')
  assert.equal(google['--boot-disk-size'], '20GB')
  assert.equal(google['--tags'], 'oceanohub-iap')
  for (const flag of ['--no-address', '--no-service-account', '--no-scopes']) {
    assert.equal(google[flag], null)
  }
  assert.equal(Object.keys(google).length, 10)
  const oracle = JSON.parse(read('deploy/profiles/oracle-a1.json'))
  assert.deepEqual(oracle, {
    shape: 'VM.Standard.A1.Flex',
    shapeConfig: { ocpus: 1, memoryInGBs: 2 },
    bootVolumeSizeInGbs: 50,
    assignPublicIp: false
  })
  const examples = shell(read('deploy/profiles/README.md'))
  assert.equal(examples.length, 2)
  assert.match(examples[0], /--zone=us-central1-a .*--flags-file=deploy\/profiles\/google-e2\.json$/)
  assert.match(examples[1], /--from-json file:\/\/deploy\/profiles\/oracle-a1\.json$/)
  for (const command of examples) assert.doesNotMatch(command, /--quiet|--force|--assign-public-ip/)
})

test('os READMEs localizados preservam a medição e as fontes dos sete painéis', () => {
  const main = read('README.md')
  // Both compact and spaced Markdown separators are valid. Read the first table as a block.
  const rows = doc => doc.split('\n\n').find(block => block.startsWith('|')).split('\n').slice(2)
  const sources = rows(read('docs/COMPARE.md'))
  assert.equal(sources.length, 7)
  const headings = new Set()
  for (const [i, [code, name]] of Object.entries(languages).entries()) {
    const path = readmes[i]
    const doc = read(path)
    assert.ok(main.includes('[' + name + '](' + path + ')'), code)
    assert.ok(doc.includes('](' + (path.startsWith('docs/') ? '../' : 'docs/') + guidePath(code) + ')'), path)
    assert.ok(doc.includes('COMPARE.md)'), path)
    assert.ok(doc.includes('WORDPRESS.md') && doc.includes('GALERIA.md#wordpress'), path)
    const v=read('Cargo.toml').match(/^version = "([0-9.]+)"/m)[1]
    const starter='/releases/download/v'+v+'/oceanohub-start.html'
    for (const copy of [doc, read('docs/'+guidePath(code))]) {
      assert(copy.includes(starter),path)
      assert(copy.includes('FILES.md'),path)
      assert(!copy.includes('releases/download/v0.6.0/'),path)
    }
    assert(doc.includes('oceanohub-community-'+v+'-windows-x64.zip'),path)
    assert(doc.includes('oceanohub-community-'+v+'-linux-x64.tar.gz'),path)
    assert(doc.includes('oceanohub-community-'+v+'-linux-arm64.tar.gz'),path)
    assert.equal(doc.includes('dir="rtl"'), direction(code) === 'rtl', path)
    const headline = doc.match(/^> \*\*(.+208 MiB.*)\*\*$/m)?.[1]
    assert.ok(headline, path)
    headings.add(headline)
    assert.match(doc, /Debian(?:em)?[ -]12/, path)
    for (const text of ['360', '1 MiB', 'job/160560658401', 'SpamAssassin', 'ClamAV']) {
      assert.ok(doc.includes(text), path + ' ' + text)
    }
    const panelRows = rows(doc)
    assert.equal(panelRows.length, 7, path)
    sources.forEach((row, idx) => {
      const link = row.match(/\[.+?\]\(https?:\/\/[^)]+\)/)[0]
      const ram = row.match(/\d+ (?:MiB|MB|GB)/g)
      assert.ok(panelRows[idx].includes(link), path + ' ' + link)
      assert.deepEqual(panelRows[idx].match(/\d+ (?:MiB|MB|GB)/g), ram, path)
    })
  }
  assert.equal(headings.size, readmes.length)
  assert.deepEqual(rows(read('README.en.md')), rows(main))
})
