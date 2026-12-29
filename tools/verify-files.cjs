// Local-only, disposable panel. No live site, root access or SFTP connection required.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {mkdtemp,readFile,rm}=require('node:fs/promises')
const {join}=require('node:path')
const {tmpdir}=require('node:os')
const {start}=require('./test-server.cjs')

async function run(){
  if(!process.env.OCEANO_BROWSER) throw Error('Set OCEANO_BROWSER to the installed Chromium browser')
  const {languages}=await import('../src/language.mjs')
  const pt=JSON.parse(await readFile(join(__dirname,'../locales/pt-BR.json'),'utf8'))
  const dir=await mkdtemp(join(tmpdir(),'oceano-editor-'))
  let browser,server
  try{
    server=await start(dir)
    const key=(await readFile(join(dir,'admin.key'),'utf8')).trim()
    browser=await chromium.launch({executablePath:process.env.OCEANO_BROWSER,headless:true,chromiumSandbox:true})
    const ctx=await browser.newContext({locale:'pt-BR',viewport:{width:1366,height:900}})
    const errors=[]
    const page=await ctx.newPage()
    ctx.setDefaultTimeout(10000)
    ctx.on('page',tab=>tab.on('pageerror',err=>errors.push(err.message)))
    page.on('pageerror',err=>errors.push(err.message))
    await ctx.route('**/*',route=>{
      const url=route.request().url()
      if(url.startsWith(server.admin+'/') || url.startsWith('blob:')) return route.continue()
      errors.push(url)
      return route.abort()
    })
    const auth=async(tab,what)=>{
      await tab.click(what)
      await tab.fill('#key',key)
      await tab.click('#confirm')
    }
    const open=async tab=>{
      await tab.goto(server.admin+'/#arquivos')
      await auth(tab,'#open-files')
      await tab.waitForSelector('#file-work')
      assert.equal(await tab.inputValue('#key'),'')
    }
    const commit=async()=>{
      await auth(page,'#publish-files')
      await page.waitForURL('**/#versoes')
      await page.waitForSelector('#versoes tbody .green')
    }
    const input=async(selector,name,value)=>{
      await page.click(selector)
      if(name!==null) await page.fill('#file-path',name)
      if(value!==null) await page.fill('#file-text',value)
      await page.click('#file-ok')
    }
    const fits=async tab=>{
      const over=await tab.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
      assert.ok(over<=0,'overflow '+over+'px at '+await tab.locator('html').getAttribute('lang'))
    }
    const shot=async name=>{
      if(!process.env.OCEANO_WP_CAPTURES) return
      assert.equal(await page.locator('dialog[open]').count(),0)
      assert.equal(await page.inputValue('#key'),'')
      await page.screenshot({path:join(process.env.OCEANO_WP_CAPTURES,name+'.png'),fullPage:true})
    }
    await open(page)
    assert.equal(await page.isVisible('#media-links'),false)
    await input('#new-page','Ateliê Mar & Sol','<script>window.test=1</script>\nPágina inicial')
    await input('#new-file','teste.php','oops')
    assert.equal(await page.textContent('#file-problem'),pt.badPath)
    await page.click('#file-cancel')
    await input('#new-folder','imagens',null)
    const file=Buffer.from('conteúdo de teste')
    await page.setInputFiles('#file-picker',{name:'loja.txt',mimeType:'text/plain',buffer:file})
    await page.waitForSelector('#file-rows bdi')
    const dl=page.waitForEvent('download')
    await page.getByRole('button',{name:pt.download+' · imagens/loja.txt'}).click()
    assert.deepEqual(await readFile(await (await dl).path()),file)
    await input('[aria-label="Renomear ou mover · imagens/loja.txt"]','contato.txt',null)
    await input('[aria-label="Editar · contato.txt"]',null,'Atendimento de segunda a sexta.')
    await page.setInputFiles('#file-picker',{name:'CONTATO.txt',mimeType:'text/plain',buffer:file})
    await page.waitForFunction(msg=>document.querySelector('#file-error').textContent===msg,pt.badPath)
    await input('#new-file','notas.txt','temporário')
    await input('[aria-label="Excluir · notas.txt"]',null,null)
    assert.equal(await page.locator('#file-rows bdi').count(),2)
    assert.ok(!(await (await fetch(server.site+'/')).text()).includes('Mar &amp; Sol'))
    await shot('files')
    await page.setViewportSize({width:320,height:800})
    for(const code of Object.keys(languages)){
      await page.selectOption('#lang',code)
      await page.waitForFunction(lang=>document.documentElement.lang===lang,code)
      await fits(page)
      await page.click('#new-file')
      await fits(page)
      await page.click('#file-cancel')
    }
    await page.selectOption('#lang','pt-BR')
    await page.waitForFunction(()=>document.documentElement.lang==='pt-BR')
    await page.setViewportSize({width:1366,height:900})
    await commit()
    const body=await (await fetch(server.site+'/')).text()
    assert.ok(body.includes('Mar &amp; Sol') && body.includes('&lt;script&gt;') && !body.includes('<script>'))
    assert.equal(await (await fetch(server.site+'/contato.txt')).text(),'Atendimento de segunda a sexta.')
    const other=await ctx.newPage()
    await open(other)
    await other.click('#new-file')
    await other.fill('#file-path','outro.txt')
    await other.click('#file-ok')
    await open(page)
    await page.click('#new-page')
    assert.equal(await page.inputValue('#file-path'),'Ateliê Mar & Sol')
    await page.click('#file-cancel')
    await input('[aria-label="Excluir · contato.txt"]',null,null)
    await commit()
    await auth(other,'#publish-files')
    await other.waitForFunction(msg=>document.querySelector('#error').textContent===msg,pt.stale)
    assert.equal((await fetch(server.site+'/outro.txt')).status,404)
    await other.click('#cancel')
    await other.click('#discard-files')
    await other.click('#file-ok')
    assert.equal((await fetch(server.site+'/contato.txt')).status,404)
    await auth(page,'[data-action="activate"]')
    await page.waitForSelector('#authorize',{state:'hidden'})
    await page.waitForFunction(async url=>(await fetch(url)).ok,server.admin+'/health')
    assert.equal((await fetch(server.site+'/contato.txt')).status,200)
    assert.ok(!await page.evaluate(secret=>[document.body.innerHTML,JSON.stringify(localStorage),
      JSON.stringify(sessionStorage)].some(text=>text.includes(secret)),key))
    assert.deepEqual(errors,[])
    console.log('Files: page, drafts, 41 locales at 320px, download, upload, edit, move, remove, conflict, rollback, no external requests')
  }finally{
    if(browser) await browser.close()
    if(server) await server.close()
    await rm(dir,{recursive:true,force:true})
  }
}
run().catch(err=>{console.error(err);process.exitCode=1})
