import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp,readFile,readdir,rm } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { start } from './test-server.cjs'
import { setupCommand, wordpressLocales } from '../src/wordpress.mjs'
import { installCommand, playground, tunnel } from '../src/start.mjs'
import { publicHost,caddyfile } from '../src/domain.mjs'
import { detectLanguage,direction,fromHeader,guidePath,isLanguage,languages } from '../src/language.mjs'
import { buildPlanner } from './build-planner.mjs'
import { buildDemo } from './build-demo.mjs'
import { buildStart } from './build-start.mjs'

const root=new URL('../',import.meta.url)
const read=async path=>(await readFile(new URL(path,root),'utf8')).replaceAll('\r\n','\n')
const codes=Object.keys(languages)

test('WordPress preparation restricts arguments to a public host and a known language pack',()=>{
  assert.deepEqual(Object.keys(wordpressLocales).sort(),[...codes].sort())
  const base='sudo python3 -I /opt/oceanohub/wordpress/guided.py blog.minhaloja.com.br'
  assert.equal(setupCommand(' Blog.MinhaLoja.com.br '),base+' --profile site --locale en_US')
  assert.equal(setupCommand('blog.minhaloja.com.br','pt-BR','shop'),base+' --profile shop --locale pt_BR')
  for(const code of codes){
    assert.match(wordpressLocales[code],/^[a-z]{2,3}(_[A-Z]{2})?$/)
    assert.ok(setupCommand('blog.minhaloja.com.br',code).startsWith(base))
  }
  for(const bad of ['127.0.0.1','localhost','example.com','blog.meusite.com; exit',
    '$(pwd).com','blog.test','-flag.br','a.br\narg','a.br/path','a.br --locale es_ES'])
    assert.throws(()=>setupCommand(bad,'en'))
  for(const code of ['en --flag','constructor','__proto__','pt_BR',''])
    assert.throws(()=>setupCommand('blog.minhaloja.com.br',code))
})

test('The first-run helper never places visitor data in Playground URLs or shell arguments',()=>{
  const get=profile=>new URL(playground(profile,'pt-BR'))
  for(const profile of ['site','blog','shop']){
    assert.equal(get(profile).origin,'https://playground.wordpress.net')
    assert.equal(get(profile).searchParams.get('storage'),'temp')
    assert.equal(get(profile).searchParams.get('language'),'pt_BR')
    assert.equal(get(profile).searchParams.get('plugin'),profile==='shop'?'woocommerce':null)
    const script=installCommand('blog.minhaloja.com.br','pt-BR',profile,'0.7.1','9'.repeat(64))
    assert.ok(script.endsWith('--wordpress blog.minhaloja.com.br pt_BR '+profile+')'))
    assert.match(script,/sha256sum -c - && sudo bash/)
    assert.ok(!script.includes('| sudo'))
  }
  for(const value of ['test.ru; false','site','site.example','-V','som\u200be.website','a.b\npwd']){
    assert.throws(()=>tunnel(value))
    assert.throws(()=>installCommand(value,'en','site','0.7.1','f'.repeat(64)))
  }
  assert.match(tunnel('site.real.tld'),/127\.0\.0\.1:3420:127\.0\.0\.1:3420 .*ubuntu@site\.real\.tld$/)
  for(const bad of ['shop --other','__proto__','x','$(pwd)','']){
    assert.throws(()=>setupCommand('host.real.tld','pt-BR',bad))
    assert.throws(()=>installCommand('host.real.tld','en','blog',bad,'0'.repeat(64)))
    assert.throws(()=>installCommand('host.real.tld','en','blog','0.7.1',bad))
  }
})

test('domain helper only targets the public site',()=>{
  assert.equal(publicHost(' LOJA.SEU-SITE.COM.BR '),'loja.seu-site.com.br')
  assert.equal(caddyfile('MEUSITE.COM.BR'),'meusite.com.br {\n\tencode gzip\n\treverse_proxy 127.0.0.1:8080\n}\n')
  for(const value of ['*.host.net','example.org','site.test','site.invalid','localhost','host:3420','host.com/path',
      '127.0.0.1','site.com\nother.com','a..com','https://site.com','a'.repeat(64)+'.com']){
    assert.throws(()=>caddyfile(value))
  }
})

test('regional preferences, browser aliases, scripts and fallback',()=>{
  const cases={
    'pt-PT':'pt-BR','en_GB':'en','fr-CA':'fr','es-419':'es','zh-Hant':'zh-Hant','zh-Hans-HK':'zh-Hans',
    'zh-MO':'zh-Hant','zh-TW':'zh-Hant','zh-Hant-CN':'zh-Hant','zh-CN':'zh-Hans','zh':'zh-Hans',
    'yue-HK':'zh-Hant','no-NO':'nb','nn-NO':'nb','tl-PH':'fil','in-ID':'id','iw-IL':'he','ar-EG':'ar'
  }
  for(const [input,expected] of Object.entries(cases)) assert.equal(detectLanguage([input]),expected,input)
  for(const code of codes) assert.equal(detectLanguage([code]),code)
  assert.equal(detectLanguage([null,'$','xx-ZZ','fr-BE','it']),'fr')
  assert.equal(detectLanguage([]),'en')
  assert.equal(fromHeader('de;q=0.2, *;q=0.9, fr;q=0.8, pt;q=0, en;q=oops'),'fr')
  assert.equal(fromHeader('pt-BR;q=0,ja,fr'),'ja')
  assert.equal(fromHeader(),'en')
  assert.deepEqual(codes.filter(c=>direction(c)==='rtl').sort(),['ar','fa','he','ur'])
  for(const key of ['__proto__','constructor','../package','toString','en_US','en.json',null]) assert.equal(isLanguage(key),false)
})

test('catalogs, public guides and embedded files stay in sync',async()=>{
  const keys=Object.keys(JSON.parse(await read('locales/en.json'))).sort()
  const files=await readdir(new URL('locales/',root))
  assert.deepEqual(files.sort(),codes.map(c=>c+'.json').sort())
  assert.equal(new Set(codes.map(c=>c.split('-')[0])).size,40)
  const guides=(await readdir(new URL('docs/cloud/',root))).filter(f=>f.endsWith('.md')&&f!=='README.md')
  assert.deepEqual(['NUVEM.md',...guides.map(f=>'cloud/'+f)].sort(),codes.map(guidePath).sort())
  const terms={"localInfo":["Python 3","Caddy 2"],"terminalInfo":["python3"],"configInfo":["80","443","Caddyfile"],"missingIndex":["index.html"],"gc":["IPv4","IAP","NAT"],"ohelp":["A1","OCPU"]}
  const titles=new Set()
  for(const code of codes){
    const text=JSON.parse(await read('locales/'+code+'.json'))
    assert.deepEqual(Object.keys(text).sort(),keys,code)
    for(const [k,v] of Object.entries(text)){
      assert.equal(typeof v,'string')
      assert.ok(v.trim().length>0&&!/[<>\uFFFD]/u.test(v),code+' '+k)
    }
    assert.match(text.guidePublish,/index\.html/,code)
    assert.match(text.proxy,/8080/,code)
    assert.match(text.proxy,/3420/,code)
    for(const [key,parts] of Object.entries(terms)) {
      for(const part of parts) assert.ok(text[key].includes(part),code+' '+key+' '+part)
    }
    titles.add(text.planTitle)
    const guide=await read('docs/'+guidePath(code))
    for(const anchor of ['google-cloud','oracle-cloud']) assert.ok(guide.includes('id="'+anchor+'"'))
    if(code!=='pt-BR') for(const key of ['new','open','activate','domain','planner','language','auto']) assert.ok(guide.includes('| '+text[key]+' |'),code+' '+key)
  }
  assert.ok(titles.size>=38)
})

test('the single-file planner is up to date and pins the bundled script',async()=>{
  const html=await read('docs/cloud/planejador.html')
  assert.ok(html===await buildPlanner(),'Regenerate with node tools/build-planner.mjs')
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  assert.equal(scripts.length,1)
  const hash=createHash('sha256').update(scripts[0][1]).digest('base64')
  assert.ok(html.includes("script-src 'sha256-"+hash+"'"))
  assert.doesNotMatch(html,/<(?:script|iframe)\b[^>]*\bsrc=|<link .*stylesheet|\bfetch\(/i)
})

test('offline guides use only the two original, embedded OceanoHub assets',async()=>{
  assert.ok(await read('docs/start.html')===await buildStart(),'Regenerate with node tools/build-start.mjs')
  const asset=async name=>'data:image/svg+xml;base64,'+(await readFile(new URL('branding/oceanohub/'+name+'.svg',root))).toString('base64')
  const logo=await asset('marca'), icon=await asset('simbolo')
  for (const path of ['docs/start.html','docs/cloud/planejador.html']){
    const html=await read(path)
    assert.ok(html.includes("default-src 'none'; img-src data:;"))
    assert.ok(html.includes('<link rel="icon" type="image/svg+xml" href="'+icon+'">'))
    assert.ok(html.includes('<img src="'+logo+'" alt="OceanoHub.com" width="1304" height="205">'))
    assert.equal((html.match(/<img\b/gi)??[]).length,1)
    assert.doesNotMatch(html,/<source\b|\bsrcset=/i)
  }
})

test('demo assets and the 40 languages link back to the official site',async t=>{
  const base=await mkdtemp(join(tmpdir(),'oceano-brand-'))
  t.after(()=>rm(base,{recursive:true,force:true}))
  const files=await buildDemo(base)
  const demo=await readFile(join(base,'index.html'),'utf8')
  for(const name of ['marca.svg','simbolo.svg']){
    assert.ok(files.includes(name) && demo.includes('"'+name+'"'),name)
    assert.deepEqual(await readFile(join(base,name)),await readFile(new URL('branding/oceanohub/'+name,root)))
  }
  assert.ok(demo.includes('href="https://oceanohub.com/"'))
  await readFile(new URL('docs/oceanohub.png',root))
  for(const code of ['main',...codes]){
    const prefix=['main','en','pt-BR'].includes(code)?'':'docs/readme/'
    const file=prefix+'README'+(code==='main'?'':'.'+code)+'.md'
    const logo=(prefix?'../../':'')+'docs/oceanohub.png'
    assert.ok((await read(file)).startsWith('<a href="https://oceanohub.com/"><img src="'+logo+'"'),file)
  }
})

test('HTTP language negotiation and private routes',async t=>{
  const base=await mkdtemp(join(tmpdir(),'oceano-locales-'))
  let server
  t.after(async()=>{
    await server?.close()
    await rm(base,{recursive:true,force:true})
  })
  server=await start(base)
  const endpoint=url=>(path,headers={})=>fetch(url+path,{headers})
  const panel=endpoint(server.admin), site=endpoint(server.site)
  for (const name of ['marca','simbolo']){
    const path='/'+name+'.svg'
    assert.equal((await site(path)).status,404)
    const img=await panel(path)
    assert.equal(img.status,200)
    assert.equal(img.headers.get('content-type'),'image/svg+xml')
    assert.equal(await img.text(),await read('branding/oceanohub/'+name+'.svg'))
  }
  const home=await (await panel('/')).text()
  assert.ok(home.includes('href="/simbolo.svg"'))
  assert.ok(home.includes('src="/marca.svg" alt="OceanoHub.com"'))
  for(const path of ['/planner','/lang/pt-BR.json','/language.mjs']){
    assert.equal((await site(path)).status,404)
    assert.equal((await panel(path)).status,200)
  }
  for(const path of ['/lang/constructor.json','/lang/en.json?file=other','/lang/%2e%2e%2fpackage.json','/locales/en.json','/lang/xx.json']){
    assert.equal((await panel(path)).status,404,path)
  }
  const planner=await panel('/planner')
  assert.match(planner.headers.get('content-security-policy'),/script-src 'sha256-/)
  for(const code of codes){
    const res=await panel('/',{'Accept-Language':code})
    assert.equal(res.headers.get('vary'),'Accept-Language')
    const html=await res.text()
    assert.ok(html.includes('<html lang="'+code+'" dir="'+direction(code)+'">'),code)
    const text=await (await panel('/lang/'+code+'.json')).json()
    assert.deepEqual(text,JSON.parse(await read('locales/'+code+'.json')),code)
    assert.ok(html.includes(text.overview),code)
    assert.ok(html.includes(text.planner),code)
    assert.ok(!html.includes('undefined'),code)
  }
})
