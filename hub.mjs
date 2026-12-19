import { createServer } from 'node:http'
import { createHash } from 'node:crypto'
import { mkdir, readdir, rm, open, unlink } from 'node:fs/promises'
import { resolve, join, extname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { manageDeployments } from './src/site-deployments.mjs'
import { trustedDirectory, relativeParts, childPath, readSafeFile, within } from './src/site-files.mjs'

const mime = new Map(Object.entries({
  html:'text/html; charset=utf-8', css:'text/css', js:'text/javascript', json:'application/json',
  png:'image/png', jpg:'image/jpeg', jpeg:'image/jpeg', svg:'image/svg+xml', webp:'image/webp',
  ico:'image/x-icon', woff2:'font/woff2', txt:'text/plain; charset=utf-8'
}))
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
function parts(name) {
  const segments = relativeParts(name)
  if (segments.some(p=>p.startsWith('.') || p==='node_modules') || !mime.has(extname(name).slice(1)))
    throw Error('Arquivo fora da lista pública: '+name)
  return segments
}
export async function state(path) {
  await mkdir(path,{recursive:true,mode:0o700})
  return trustedDirectory(path)
}
async function collect(dir, prefix='', files=[], size={total:0}) {
  for (const entry of await readdir(dir,{withFileTypes:true})) {
    const name=prefix+entry.name
    if (entry.name.startsWith('.') || entry.name==='node_modules' || entry.isSymbolicLink())
      throw Error('Remova itens privados ou links do diretório público')
    if (entry.isDirectory()) {
      relativeParts(name)
      await collect(join(dir,entry.name),name+'/',files,size)
    } else {
      parts(name)
      const file=await childPath(dir,[entry.name])
      size.total+=file.stats.size
      if (size.total>8388608 || files.length>=1000) throw Error('Limite de 8 MiB ou 1.000 arquivos')
      const data=await readSafeFile(file.path,file.stats,8388608)
      files.push({path:name,sha256:digest(data),contentBase64:data.toString('base64')})
    }
  }
  return files
}
export const history=async root=>(await manageDeployments(root,'list')).deployments
export async function change(root,command,id,source) {
  if (!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(id??'')) throw Error('Informe uma versão válida')
  const lock=join(root,'writer.lock')
  const handle=await open(lock,'wx',0o600)
  try {
    if(command==='publish'){
      if(!source) throw Error('Informe a pasta pública')
      const dir=await trustedDirectory(source)
      if(within(dir,root)||within(root,dir)) throw Error('Separe a origem dos dados')
      const files=await collect(dir)
      if(!files.some(f=>f.path==='index.html')) throw Error('Falta index.html')
      await manageDeployments(root,'stage',{releaseId:id,files})
    } else if(command==='remove'){
      const list=await history(root)
      if(!list.some(r=>r.releaseId===id&&r.status==='staged') ||
        (await readdir(root)).includes('activation.json')) throw Error('Remoção indisponível')
      const folder=await childPath(root,['release-'+id])
      await rm(folder.path,{recursive:true})
      return {removed:id}
    } else if(command!=='activate') throw Error('Use publish, activate, remove, list ou serve')
    return (await manageDeployments(root,'activate',{},id)).deployment
  } finally {
    await handle.close()
    await unlink(lock)
  }
}
async function json(root,path) {
  const f=await childPath(root,path)
  return JSON.parse((await readSafeFile(f.path,f.stats,6*1024*1024)).toString())
}
export function server(root,admin=false) {
  let pending=0
  return createServer(async(req,res)=>{
    if(pending>=6) return res.writeHead(503,{'Retry-After':'2'}).end()
    pending++
    res.once('close',()=>{ pending-- })
    res.setHeader('X-Content-Type-Options','nosniff')
    res.setHeader('Cache-Control','no-store')
    res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
    try {
      if(!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end()
      if(admin){
        if(req.headers.host!=='127.0.0.1:'+req.socket.localPort) return res.writeHead(403).end()
        if(req.url==='/health') return res.writeHead(200).end('ok')
        if(req.url!=='/') return res.writeHead(404).end()
        const list=await history(root)
        const rows=list.map(r=>{
          if(!/^[a-zA-Z0-9_-]+$/.test(r.releaseId)) throw Error()
          return '<tr><td>'+r.releaseId+'</td><td>'+new Date(r.createdAt).toISOString().slice(0,16).replace('T',' ')+'</td><td>'+Number(r.totalFiles)+'</td><td>'+(r.status==='active'?'<b>● Ativa</b>':'Guardada')+'</td></tr>'
        }).join('')
        const page=await import('./src/panel.mjs')
        return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(page.render(rows,list.length))
      }
      const raw=decodeURIComponent(req.url.split('?')[0])
      const name=raw.slice(1)+(raw.endsWith('/')?'index.html':'')
      const path=parts(name)
      const active=await json(root,['active.json'])
      if(!/^[a-zA-Z0-9_-]+$/.test(active.releaseId)) throw Error()
      const folder='release-'+active.releaseId
      const item=(await json(root,[folder,'release.json'])).manifest.find(f=>f.path===name)
      if(!item) throw Error()
      const file=await childPath(root,[folder,'files',...path])
      const data=await readSafeFile(file.path,file.stats,8388608)
      if(digest(data)!==item.sha256) throw Error()
      res.writeHead(200,{'Content-Type':mime.get(extname(name).slice(1))}).end(data)
    } catch { res.writeHead(404).end('Indisponível') }
  })
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  try {
    const [command,id,source]=process.argv.slice(2)
    const root=await state(resolve(process.env.OCEANO_HOME||'.oceano'))
    if(command==='serve'){
      for(const [admin,port] of [[true,3420],[false,8080]])
        server(root,admin).listen(port,'127.0.0.1',()=>console.log((admin?'Painel':'Site')+' http://127.0.0.1:'+port))
    } else console.table(command==='list'?await history(root):[await change(root,command,id,source)])
  } catch(err){console.error(err.message);process.exitCode=1}
}
