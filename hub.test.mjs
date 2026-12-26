import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { state,change,history,server } from './hub.mjs'

async function fixture(t){
  const base=await mkdtemp(join(tmpdir(),'oceano-'))
  t.after(()=>rm(base,{recursive:true,force:true}))
  const root=await state(join(base,'data')),site=join(base,'site')
  await mkdir(site,{mode:0o700})
  const write=(name,data)=>writeFile(join(site,name),data,{mode:0o600})
  await write('index.html','primeira')
  return {root,site,write}
}
async function endpoint(t,root,admin){
  const app=server(root,admin)
  await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve))
  t.after(()=>app.close())
  return (path='/',opts)=>fetch('http://127.0.0.1:'+app.address().port+path,opts)
}
test('publicação, leitura, restauração e remoção',async t=>{
  const {root,site,write}=await fixture(t)
  const get=await endpoint(t,root)
  await change(root,'publish','v1',site)
  await write('index.html','segunda')
  await change(root,'publish','v2',site)
  assert.equal(await (await get()).text(),'segunda')
  await change(root,'activate','v1')
  assert.equal(await (await get()).text(),'primeira')
  await assert.rejects(change(root,'remove','v1'))
  await change(root,'remove','v2')
  assert.equal((await history(root)).length,1)
})
test('segredos e excesso de tamanho não entram na versão',async t=>{
  const {root,site,write}=await fixture(t)
  await write('.env','EXAMPLE=1')
  await assert.rejects(change(root,'publish','v1',site))
  await rm(join(site,'.env'))
  await write('large.png',Buffer.alloc(8388608))
  await assert.rejects(change(root,'publish','v2',site))
  assert.deepEqual(await history(root),[])
})
test('painel separado do site público',async t=>{
  const {root,site}=await fixture(t)
  await change(root,'publish','v1',site)
  const get=await endpoint(t,root),panel=await endpoint(t,root,true)
  assert.match(await (await panel()).text(),/v1/)
  assert.equal((await panel('/',{method:'POST'})).status,405)
  for(const path of ['/active.json','/.env','/health','/%2e%2e%2factive.json']) assert.equal((await get(path)).status,404)
})
test('alteração no disco interrompe a entrega do arquivo',async t=>{
  const {root,site}=await fixture(t)
  await change(root,'publish','v1',site)
  await writeFile(join(root,'release-v1','files','index.html'),'alterado')
  const get=await endpoint(t,root)
  assert.equal((await get()).status,404)
})

test('chave, origem e publicação pelo painel',async t=>{
  const {root}=await fixture(t)
  const panel=await endpoint(t,root,true)
  const origin=new URL((await panel()).url).origin
  const key='c'.repeat(64)
  const headers={'Content-Type':'application/json',origin,authorization:'Bearer '+key}
  const send=(command,id,files,override)=>panel('/change',{method:'POST',headers:{...headers,...override},body:JSON.stringify({command,id,files})})
  const files=[{path:'index.html',contentBase64:Buffer.from('novo').toString('base64')}]
  assert.equal((await send('upload','v1',files)).status,403)
  await writeFile(join(root,'admin.key'),key,{mode:0o600})
  assert.equal((await send('upload','v1',files,{origin:'http://127.0.0.1:8080'})).status,403)
  assert.equal((await send('upload','v1',files,{authorization:''})).status,403)
  for(const path of ['.env','../index.html','node_modules/a.js','server.mjs']){
    assert.equal((await send('upload','v1',[...files,{...files[0],path}])).status,400)
  }
  assert.equal((await send('upload','v1',files)).status,204)
  assert.equal((await send('upload','v2',files)).status,204)
  assert.equal((await send('activate','v1')).status,204)
  assert.equal((await send('remove','v1')).status,400)
  assert.equal((await send('remove','v2')).status,204)
  assert.equal((await history(root))[0].releaseId,'v1')
})
test('métricas e interface só no painel',async t=>{
  const {root}=await fixture(t)
  const panel=await endpoint(t,root,true),site=await endpoint(t,root)
  for(const path of ['/metrics','/ui.css','/ui.js','/health']){
    assert.equal((await panel(path)).status,200)
    assert.equal((await site(path)).status,404)
  }
  assert.equal((await panel('/admin.key')).status,404)
  assert.ok((await (await panel('/metrics')).json()).memory>0)
})

test('domínio próprio gera apenas a entrada pública do site',async()=>{
  const {publicHost,caddyfile}=await import('./src/domain.mjs')
  assert.equal(publicHost(' LOJA.SEU-SITE.COM.BR '),'loja.seu-site.com.br')
  assert.equal(caddyfile('MEUSITE.COM.BR'),'meusite.com.br {\n\tencode gzip\n\treverse_proxy 127.0.0.1:8080\n}\n')
  for(const value of ['*.host.net','example.org','site.test','site.invalid','localhost','host:3420','host.com/path',
      '127.0.0.1','site.com\nother.com','a..com','https://site.com','a'.repeat(64)+'.com']){
    assert.throws(()=>caddyfile(value))
  }
})
test('demonstração preserva chave e publicação ao reiniciar',async t=>{
  const {demo}=await import('./hub.mjs')
  const {readFile}=await import('node:fs/promises')
  const {root,site}=await fixture(t)
  await demo(root)
  const key=await readFile(join(root,'admin.key'),'utf8')
  assert.match(key,/^[0-9a-f]{64}$/)
  await change(root,'publish','nova',site)
  await demo(root)
  assert.equal(await readFile(join(root,'admin.key'),'utf8'),key)
  const list=await history(root)
  assert.equal(list.length,2)
  assert.equal(list.find(v=>v.status==='active').releaseId,'nova')
})
test('uma publicação interrompida não troca o conteúdo ativo',async t=>{
  const {root,site}=await fixture(t)
  await change(root,'publish','v1',site)
  await writeFile(join(root,'writer.lock'),'')
  await assert.rejects(change(root,'publish','v2',site),e=>e.code==='EEXIST')
  const get=await endpoint(t,root)
  assert.equal(await (await get()).text(),'primeira')
  assert.deepEqual((await history(root)).map(v=>v.releaseId),['v1'])
})
