// Optional browser test. Use an installed Chromium browser and an isolated demo.
const {chromium} = require('playwright')
const assert = require('node:assert/strict')
const {mkdtemp,readFile,rm} = require('node:fs/promises')
const {join,resolve} = require('node:path')
const {tmpdir} = require('node:os')
const {once} = require('node:events')

async function test(){
  if (!process.env.OCEANO_BROWSER) throw Error('Set OCEANO_BROWSER to the installed Chromium executable')
  const {demo,change,server} = await import('../hub.mjs')
  const dir = await mkdtemp(join(tmpdir(),'oceano-browser-'))
  const save = process.argv.includes('--screenshots')
  let browser, panel
  try {
    const root = await demo(dir)
    const key = await readFile(join(root,'admin.key'),'utf8')
    const source = resolve(__dirname,'../example')
    await change(root,'publish','portfolio-v2',source)
    panel = server(root,true).listen(0,'127.0.0.1')
    await once(panel,'listening')
    browser = await chromium.launch({executablePath:process.env.OCEANO_BROWSER,headless:true,chromiumSandbox:true})
    const context = await browser.newContext({viewport:{width:1320,height:960},locale:'pt-BR'})
    const page = await context.newPage()
    // Public gallery uses example readings only. Normal runs exercise the real endpoint.
    if(save) {
      const mib=1024**2
      await page.route('**/metrics',route=>route.fulfill({json:{
        cpu:12,ram:628*mib,memory:2048*mib,disk:4096*mib,capacity:20480*mib,
        node:'v24.24.0',arch:'arm64',os:'linux',rss:54*mib,uptime:15060
      }}))
    }
    const failures = []
    page.on('pageerror',e=>failures.push(e.message))
    page.on('response',r=>{if(r.status()>=400 && !r.url().endsWith('/change'))failures.push(r.url())})
    // Exercise the copy button without changing the operator's clipboard.
    await page.addInitScript(()=>{
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copied=text}}})
    })
    page.setDefaultTimeout(10000)
    await page.goto('http://127.0.0.1:'+panel.address().port)
    const snapshot=async name=>{
      if(!save)return
      assert.equal(await page.inputValue('#key'),'')
      assert.equal((await page.content()).includes(key.trim()),false)
      await page.mouse.move(0,0)
      await page.screenshot({path:resolve(__dirname,'../docs/'+name+'.png'),fullPage:true,animations:'disabled',caret:'hide'})
    }
    const fits=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    const confirm=async()=>{
      await page.fill('#key',key)
      const [res]=await Promise.all([page.waitForResponse(r=>r.url().endsWith('/change')),page.click('#confirm')])
      assert.equal(res.status(),204)
      await page.waitForSelector('dialog',{state:'hidden'})
    }
    await page.click('button[data-action=upload]')
    await page.fill('#version','portfolio-v3')
    await page.setInputFiles('#folder',source)
    await page.waitForSelector('output:text("index.html")')
    await snapshot('publicar')
    await page.fill('#key','invalid')
    await page.click('#confirm')
    await page.waitForSelector('#error:text("Chave inválida")')
    assert.equal(await page.inputValue('#key'),'')
    await confirm()
    await page.waitForSelector('.hero h2:has-text("portfolio-v3")')
    await page.waitForFunction(()=>document.querySelector('#cpu strong').textContent.includes('%'))
    await fits()
    await snapshot('painel')
    if(save){
      await page.selectOption('#lang','ar')
      await page.waitForSelector('html[lang="ar"][dir="rtl"] #lang[data-language="ar"]')
      await snapshot('painel-ar')
      await page.selectOption('#lang','auto')
      await page.waitForSelector('#lang[data-language="pt-BR"]')
      const planner=await context.newPage()
      await planner.goto(new URL('/planner',page.url()).href)
      await planner.waitForSelector('#lang[data-language="pt-BR"]')
      await planner.fill('#gdisk','5')
      await planner.fill('#out','0.35')
      await planner.locator('#out').blur()
      assert.ok(await planner.isDisabled('#export'))
      assert.equal((await planner.content()).includes(key.trim()),false)
      await planner.screenshot({path:resolve(__dirname,'../docs/planejador.png'),fullPage:true,animations:'disabled',caret:'hide'})
      await planner.close()
    }
    await page.click('nav a[href="#dominio"]')
    await page.waitForSelector('#choose-local')
    assert.match(await page.textContent('#snippet'),/local_https.py/)
    await snapshot('dominio')
    await page.click('#choose-public')
    for(const invalid of ['https://site.invalid','bad{host}', '127.0.0.1','site.example.org']){
      await page.fill('#host',invalid)
      assert.ok(await page.isDisabled('#copy'))
    }
    await page.fill('#host','WWW.SEU-SITE.COM.BR')
    await page.click('#copy')
    await page.waitForSelector('#copy-info:text("Copiado.")')
    await snapshot('caddy')
    assert.match(await page.evaluate(()=>window.copied),/^www\.seu-site\.com\.br \{[\s\S]*127\.0\.0\.1:8080/)
    for(const width of [1024,768,390,320]){
      await page.setViewportSize({width,height:844})
      await fits()
    }
    await page.click('nav a[href="#resumo"]')
    await fits()
    await page.setViewportSize({width:390,height:844})
    await snapshot('celular')
    if(save)await page.setViewportSize({width:1320,height:960})
    await page.click('[data-action=activate][data-id=portfolio-v2]')
    await snapshot('restaurar')
    await confirm()
    await page.waitForSelector('.hero h2:has-text("portfolio-v2")')
    await page.click('[data-action=remove][data-id=portfolio-v3]')
    await confirm()
    await page.waitForFunction(()=>document.querySelectorAll('tbody tr').length===2)
    if(save)await page.setViewportSize({width:1320,height:1040})
    await page.click('nav a[href="#guia"]')
    await page.waitForSelector('details[open]')
    await snapshot('guia')
    assert.deepEqual(failures,[])
    console.log('OK - desktop, mobile, domains, upload, invalid key, rollback and removal')
  } finally {
    await browser?.close()
    panel?.close()
    await rm(dir,{recursive:true,force:true})
  }
}
test().catch(e=>{console.error(e);process.exitCode=1})
