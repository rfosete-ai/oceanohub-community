import { createHash } from 'node:crypto'
import { readFile,writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { languages } from '../src/language.mjs'
import { embedBrand } from './brand.mjs'

const read=async path=>(await readFile(new URL('../'+path,import.meta.url),'utf8')).replaceAll('\r\n','\n')
const keys=[
  'language','auto','planner','back','disk','memory',
  'planTitle','planIntro','profile','reset','region','ghours','gdisk','out','size','ohours','omem','odisk',
  'ghelp','ohelp','gc','oc','projection','gspec','ospec','gm','transfer','storage','full','more',
  'invalid','invalidText','over','overText','pending','pendingText','ok','okText','button','fine','rules','installGuide'
]

// Bundle just the planner copy and the same locale selection logic used by the dashboard.
export async function buildPlanner(){
  const translations={}
  for(const code of Object.keys(languages)){
    const source=JSON.parse(await read('locales/'+code+'.json'))
    translations[code]=Object.fromEntries(keys.map(key=>{
      if(!source[key]) throw Error(code+' / '+key)
      return [key,source[key]]
    }))
  }
  const common=(await read('src/language.mjs')).replace(/^export /gm,'')
  const data=JSON.stringify(translations).replaceAll('<','\\u003c')
  const template=await embedBrand(await read('tools/planejador.template.html'))
  const body=template.replace('/* I18N */',()=>common+'\nconst translations='+data)
  const [,script]=body.match(/<script>([\s\S]*?)<\/script>/)
  const hash=createHash('sha256').update(script).digest('base64')
  return body.replace('SIGNATURE','sha256-'+hash)
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  await writeFile(new URL('../docs/cloud/planejador.html',import.meta.url),await buildPlanner())
}
