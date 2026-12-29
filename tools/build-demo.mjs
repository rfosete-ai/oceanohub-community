import {readFile,mkdir,copyFile,writeFile} from 'node:fs/promises'
import {resolve,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {languages} from '../src/language.mjs'
const root=fileURLToPath(new URL('../',import.meta.url))
export async function buildDemo(dest){
  await mkdir(dest,{recursive:true})
  const catalogs={}
  for(const code of Object.keys(languages)) catalogs[code]=JSON.parse(await readFile(join(root,'locales',code+'.json'),'utf8'))
  const files=['index.html','demo.css','app.js']
  for(const f of files)await copyFile(join(root,'demo',f),join(dest,f))
  const brand=['marca.svg','simbolo.svg']
  for(const f of brand)await copyFile(join(root,'branding/oceanohub',f),join(dest,f))
  await copyFile(join(root,'src/language.mjs'),join(dest,'language.js'))
  await writeFile(join(dest,'catalogs.js'),'export const catalogs='+JSON.stringify(catalogs)+'\n')
  return [...files,...brand,'language.js','catalogs.js']
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await buildDemo(resolve(process.argv[2]||'dist/demo'))
