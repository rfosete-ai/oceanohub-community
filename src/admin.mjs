import { cpus, freemem, totalmem } from 'node:os'
import { readFile, statfs } from 'node:fs/promises'
import { join } from 'node:path'
import { timingSafeEqual } from 'node:crypto'
import { childPath,readSafeFile } from './site-files.mjs'

function cpu(){
  const times=cpus().map(c=>c.times)
  return {idle:times.reduce((s,c)=>s+c.idle,0),total:times.reduce((s,c)=>s+Object.values(c).reduce((a,b)=>a+b,0),0)}
}
let last=cpu(), at=Date.now(), usage=null
export async function metrics(root){
  if(Date.now()-at>=900){
    const current=cpu(),delta=current.total-last.total
    if(delta>0) usage=Math.min(100,Math.max(0,Math.round(100*(1-(current.idle-last.idle)/delta))))
    last=current
    at=Date.now()
  }
  const disk=await statfs(root)
  return {cpu:usage,ram:totalmem()-freemem(),memory:totalmem(),disk:(disk.blocks-disk.bfree)*disk.bsize,
    capacity:disk.blocks*disk.bsize,rss:process.memoryUsage().rss,uptime:Math.floor(process.uptime()),arch:process.arch,os:process.platform,node:process.version}
}
export async function adminRequest(req,res,root,actions){
  const host='127.0.0.1:'+req.socket.localPort
  const fail=(status,message)=>res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8'}).end(message)
  if(req.headers.host!==host) return fail(403,'Host inválido')
  if(req.method==='POST'&&req.url==='/change'){
    if(req.headers.origin!=='http://'+host || req.headers['content-type']!=='application/json') return fail(403,'Origem inválida')
    const key=await childPath(root,['admin.key'],{allowMissing:true})
    if(!key.stats) return fail(403,'Crie a chave no terminal primeiro.')
    const expected=await readSafeFile(key.path,key.stats,128)
    const given=Buffer.from((req.headers.authorization||'').replace(/^Bearer /,''))
    if(!/^[a-f0-9]{64}$/.test(expected.toString())||given.length!==expected.length||!timingSafeEqual(given,expected)) return fail(403,'Chave inválida.')
    if(!req.headers['content-length']||Number(req.headers['content-length'])>12*1024*1024) return fail(413,'Envio muito grande.')
    if(actions.busy) return fail(409,'Outra operação está em andamento.')
    actions.busy=true
    try{
      const buffers=[]
      for await(const chunk of req) buffers.push(chunk)
      const {command,id,files}=JSON.parse(Buffer.concat(buffers))
      if(!['upload','activate','remove'].includes(command)||typeof id!=='string') return fail(400,'Operação inválida.')
      await actions.change(root,command,id,files)
      return res.writeHead(204).end()
    }catch(e){
      return fail(400,e.code||e instanceof SyntaxError?'Verifique os dados, as permissões e o bloqueio de escrita.':e.message)
    }finally{actions.busy=false}
  }
  if(!['GET','HEAD'].includes(req.method)) return fail(405,'Método inválido')
  if(req.url==='/favicon.ico') return res.writeHead(204).end()
  if(req.url==='/health') return res.writeHead(200).end('ok')
  if(req.url==='/metrics') return res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify(await metrics(root)))
  if(['/ui.js','/ui.css','/domain.mjs'].includes(req.url)){
    const type=req.url.endsWith('.css')?'text/css':'text/javascript'
    const body=await readFile(new URL('.'+req.url,import.meta.url))
    return res.writeHead(200,{'Content-Type':type+'; charset=utf-8'}).end(body)
  }
  if(req.url!=='/') return fail(404,'Indisponível')
  const {render}=await import('./panel.mjs')
  const html=render(await actions.history(root))
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
}
