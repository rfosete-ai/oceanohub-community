import test from 'node:test'
import assert from 'node:assert/strict'
import {validateNames,starterPage,readStarter} from '../src/files.mjs'

test('Drafts do not accept traversal, hidden files, device names, executable uploads or case collisions',()=>{
  validateNames(['index.html','minhas fotos/mar-azul.jpg','dados/café.json','واجهة.css'],['minhas fotos'])
  for(const item of ['/index.html','C:/web.txt','../a.txt','.git/config.txt','x//a.txt',
    'node_modules/a.js','a. /b.png','CON.txt','nul .json','LPT².svg','script.php','xx.PHP',
    'b\\a.png','b\0a.txt','abc\u202e.png','file.exe','foto.JPG','z'.repeat(256)+'.txt']){
    assert.throws(()=>validateNames([item]),/badPath/)
  }
  for(const paths of [['x.html','X.html'],['a.txt','A.txt/ok.png']])
    assert.throws(()=>validateNames(paths),/badPath/)
  assert.throws(()=>validateNames(['folder.txt'],['folder.txt/nested']),/badPath/)
})

test('Simple editor escapes pasted text and recognizes only its own complete template',()=>{
  const title='Café "Mar & Sol" <img src="x"> 🐳',body='<script>bad()</script>\n&lt;Olá&gt;'
  const page=starterPage(title,body,'pt-BR','ltr')
  assert.ok(!page.includes('<script>') && !page.includes('<img'))
  assert.deepEqual(readStarter(page),{title,body,lang:'pt-BR',dir:'ltr'})
  assert.equal(readStarter(page.replace('</main>','<hr></main>')),undefined)
  assert.equal(readStarter('<h1>Other site</h1>'),undefined)
  assert.equal(readStarter(starterPage('عربي','','ar','rtl')).dir,'rtl')
})

test('The offline starter matches its installer, language packs and restrictive script policy',async()=>{
  const {buildStart}=await import('./build-start.mjs')
  const {readFile}=await import('node:fs/promises')
  const {createHash}=await import('node:crypto')
  const html=(await readFile(new URL('../docs/start.html',import.meta.url),'utf8')).replaceAll('\r\n','\n')
  assert.equal(html,await buildStart())
  const [,script]=html.match(/<script>([\s\S]*?)<\/script>/)
  const digest=createHash('sha256').update(script).digest('base64')
  assert(html.includes("script-src 'sha256-"+digest+"'"))
  assert(html.includes("default-src 'none'"))
  assert.doesNotMatch(html,/<script\s+src=|<iframe\b|<form\b/i)
})
