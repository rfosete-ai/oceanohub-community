import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { languages } from '../src/language.mjs'
import { embedBrand } from './brand.mjs'

const read=async name=>(await readFile(new URL('../'+name,import.meta.url),'utf8')).replaceAll('\r\n','\n')
const digest=(text,format='hex')=>createHash('sha256').update(text).digest(format)

// A complete offline guide. No fetch, no third-party scripts, no credentials.
export async function buildStart(installer){
  const version=(await read('Cargo.toml')).match(/^version = "([0-9.]+)"/m)[1]
  const shell=installer??await read('deploy/bootstrap.sh')
  if(!shell.includes('/releases/download/v'+version+'/') || !shell.includes('--wordpress'))
    throw Error('Incorrect installer')
  const page=await embedBrand(await read('tools/start.template.html'))
  const keys=new Set(['auto','language','guide','failed','copied','manualCopy','invalidHost',
    ...[...page.matchAll(/data-t="([a-zA-Z]+)"/g)].map(m=>m[1])])
  const translations={}
  for(const code of Object.keys(languages)){
    const messages=JSON.parse(await read('locales/'+code+'.json'))
    translations[code]=Object.fromEntries([...keys].map(k=>{
      if(!messages[k])throw Error(code+' '+k)
      return [k,messages[k]]
    }))
  }
  const sources=[]
  for(const name of ['language','domain','start']){
    const body=await read('src/'+name+'.mjs')
    sources.push(body.replace(/^import .*\n/gm,'').replace(/^export /gm,''))
  }
  const bundle=sources.join('\n')+'\nconst version='+JSON.stringify(version)+',checksum='+
    JSON.stringify(digest(shell))+',translations='+JSON.stringify(translations).replaceAll('<','\\u003c')
  const body=page.replace('/* BUNDLE */',()=>bundle)
  const [,script]=body.match(/<script>([\s\S]*?)<\/script>/)
  return body.replace('SIGNATURE','sha256-'+digest(script,'base64'))
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const [shell,output]=process.argv.slice(2)
  if(shell && !output) throw Error('Pass both installer and output')
  const page=await buildStart(shell?await readFile(shell,'utf8'):undefined)
  await writeFile(output||new URL('../docs/start.html',import.meta.url),page,{flag:output?'wx':'w'})
}
