import { cpus, freemem, totalmem } from 'node:os'
import { readFile, statfs } from 'node:fs/promises'
import { fromHeader, isLanguage } from './language.mjs'
import { timingSafeEqual } from 'node:crypto'
import { childPath,readSafeFile } from './site-files.mjs'

const dictionary = code => readFile(new URL('../locales/'+code+'.json',import.meta.url),'utf8')

function issue(e){
  if(e.message==='Release já existe.') return 'duplicate'
  if(e.message?.startsWith('Limite de 24 releases')) return 'maxReleases'
  if(/ponteiro anterior .*restaurado/i.test(e.message)) return 'rollback'
  if(/fora da lista pública|caminho|tipo de arquivo|arquivo não permitido/i.test(e.message)) return 'badPath'
  if(/index\.html/.test(e.message)) return 'missingIndex'
  if(/excede|8 MiB|1.000 arquivos/.test(e.message)) return 'fileLimit'
  return 'failed'
}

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
  const fail=(status,message,reason='failed')=>res.writeHead(status,{'X-Oceano-Error':reason,'Content-Type':'text/plain; charset=utf-8'}).end(message)
  if(req.headers.host!==host) return fail(403,'Host inválido')
  if(req.method==='POST'&&req.url==='/change'){
    if(req.headers.origin!=='http://'+host || req.headers['content-type']!=='application/json') return fail(403,'Origem inválida')
    const key=await childPath(root,['admin.key'],{allowMissing:true})
    if(!key.stats) return fail(403,'Crie a chave no terminal primeiro.','noKey')
    const expected=await readSafeFile(key.path,key.stats,128)
    const given=Buffer.from((req.headers.authorization||'').replace(/^Bearer /,''))
    if(!/^[a-f0-9]{64}$/.test(expected.toString())||given.length!==expected.length||!timingSafeEqual(given,expected)) return fail(403,'Chave inválida.','badKey')
    if(!req.headers['content-length']||Number(req.headers['content-length'])>12*1024*1024) return fail(413,'Envio muito grande.','fileLimit')
    if(actions.busy) return fail(409,'Outra operação está em andamento.','busy')
    actions.busy=true
    try{
      const buffers=[]
      for await(const chunk of req) buffers.push(chunk)
      const {command,id,files}=JSON.parse(Buffer.concat(buffers))
      if(!['upload','activate','remove'].includes(command)||typeof id!=='string') return fail(400,'Operação inválida.')
      await actions.change(root,command,id,files)
      return res.writeHead(204).end()
    }catch(e){
      return fail(400,e.code||e instanceof SyntaxError?'Verifique os dados, as permissões e o bloqueio de escrita.':e.message,issue(e))
    }finally{actions.busy=false}
  }
  if(!['GET','HEAD'].includes(req.method)) return fail(405,'Método inválido')
  if(req.url==='/favicon.ico') return res.writeHead(204).end()
  if(req.url==='/health') return res.writeHead(200).end('ok')
  if(req.url==='/metrics') return res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify(await metrics(root)))
  const locale=/^\/lang\/([A-Za-z-]+)\.json$/.exec(req.url)?.[1]
  if(isLanguage(locale)){
    const json=await dictionary(locale)
    return res.writeHead(200,{'Content-Type':'application/json; charset=utf-8'}).end(json)
  }
  if(req.url==='/planner'){
    const html=await readFile(new URL('../docs/cloud/planejador.html',import.meta.url),'utf8')
    const signature=html.match(/script-src '(sha256-[a-zA-Z0-9+/=]+)'/)?.[1]
    if(!signature) return fail(503,'Planejador indisponível.')
    const policy="default-src 'none'; script-src '"+signature+"'; style-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'none'; base-uri 'none'"
    return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':policy}).end(html)
  }
  if(['/ui.js','/ui.css','/domain.mjs','/language.mjs'].includes(req.url)){
    const type=req.url.endsWith('.css')?'text/css':'text/javascript'
    const body=await readFile(new URL('.'+req.url,import.meta.url))
    return res.writeHead(200,{'Content-Type':type+'; charset=utf-8'}).end(body)
  }
  if(req.url!=='/') return fail(404,'Indisponível')
  const {render}=await import('./panel.mjs')
  const code=fromHeader(req.headers['accept-language'])
  const html=render(await actions.history(root),code,JSON.parse(await dictionary(code)))
  res.setHeader('Vary','Accept-Language')
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
}
