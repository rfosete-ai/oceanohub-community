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
test('painel separado e somente leitura',async t=>{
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
