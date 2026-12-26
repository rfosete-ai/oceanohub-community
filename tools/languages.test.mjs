import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp,readFile,readdir,rm } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { server,state } from '../hub.mjs'
import { detectLanguage,direction,fromHeader,guidePath,isLanguage,languages } from '../src/language.mjs'
import { buildPlanner } from './build-planner.mjs'

const root=new URL('../',import.meta.url)
const read=async path=>(await readFile(new URL(path,root),'utf8')).replaceAll('\r\n','\n')
const codes=Object.keys(languages)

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

test('catalogs, public guides and install manifest stay in sync',async()=>{
  const keys=Object.keys(JSON.parse(await read('locales/en.json'))).sort()
  const files=await readdir(new URL('locales/',root))
  const installer=await read('deploy/install.py')
  const shipped=installer.match(/LOCALES = \(([\s\S]+?)\)\.split\(\)/)[1].replaceAll("'","").split(/\s+/)
  assert.deepEqual(shipped.sort(),[...codes].sort())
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
  assert.doesNotMatch(html,/<(?:script|img|iframe)\b[^>]*\bsrc=|<link .*stylesheet|\bfetch\(/i)
})

test('HTTP language negotiation and private routes',async t=>{
  const base=await mkdtemp(join(tmpdir(),'oceano-locales-'))
  const dir=await state(join(base,'data'))
  const servers=[]
  t.after(async()=>{
    await Promise.all(servers.map(app=>new Promise(resolve=>app.close(resolve))))
    await rm(base,{recursive:true,force:true})
  })
  async function endpoint(privatePanel){
    const app=server(dir,privatePanel)
    servers.push(app)
    await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve))
    return (path,headers={})=>fetch('http://127.0.0.1:'+app.address().port+path,{headers})
  }
  const panel=await endpoint(true), site=await endpoint(false)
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
    assert.ok(html.includes(text.overview),code)
    assert.ok(html.includes(text.planner),code)
    assert.ok(!html.includes('undefined'),code)
  }
})
