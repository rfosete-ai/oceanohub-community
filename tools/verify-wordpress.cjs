// Optional offline browser exercise. The real Rust panel only talks to a disposable inbox.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {mkdtemp,mkdir,readFile,rename,rm,writeFile}=require('node:fs/promises')
const {join}=require('node:path')
const {tmpdir}=require('node:os')
const {start}=require('./test-server.cjs')

async function test(){
  if(!process.env.OCEANO_BROWSER) throw Error('Select an installed Chromium with OCEANO_BROWSER')
  const base=await mkdtemp(join(tmpdir(),'oceano-wp-')),dir=join(base,'panel'),bridge=join(base,'bridge')
  const request=join(bridge,'inbox','request.json'),status=join(bridge,'status','status.json')
  const pt=JSON.parse(await readFile(join(__dirname,'../locales/pt-BR.json'),'utf8'))
  const state={domain:'loja.meusite.com.br',revision:1,profile:null,preferred:'shop',installed:false,live:false,
    version:'',commerce:'',backup:0,failed:false}
  const save=async()=>{
    await writeFile(status+'.new',JSON.stringify(state))
    await rename(status+'.new',status)
  }
  const errors=[],external=[]
  let browser,panel
  try{
    for(const path of [dir,join(bridge,'inbox'),join(bridge,'status')]) await mkdir(path,{recursive:true})
    await save()
    panel=await start(dir,'portfolio',bridge)
    const key=(await readFile(join(dir,'admin.key'),'utf8')).trim()
    browser=await chromium.launch({executablePath:process.env.OCEANO_BROWSER,headless:true,chromiumSandbox:true})
    const context=await browser.newContext({locale:'pt-BR',viewport:{width:1366,height:864}})
    const page=await context.newPage()
    page.setDefaultTimeout(16000)
    page.on('pageerror',error=>errors.push(error.message))
    await page.route('**/*',route=>{
      const url=route.request().url()
      if(url.startsWith(panel.admin+'/')) return route.continue()
      external.push(url)
      return route.abort()
    })
    await page.goto(panel.admin+'/#wordpress')
    const badge=msg=>page.waitForFunction(value=>document.querySelector('#wp-badge').textContent===value,msg)
    const fits=async()=>{
      const over=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
      assert.ok(over<=0,'unexpected horizontal overflow of '+over+' px')
    }
    const shot=async name=>{
      if(process.env.OCEANO_WP_CAPTURES){
        assert.equal(await page.locator('dialog[open]').count(),0)
        assert.equal(await page.inputValue('#key'),'')
        await page.screenshot({path:join(process.env.OCEANO_WP_CAPTURES,name+'.png'),fullPage:true})
      }
    }
    const complete=async(command,changes)=>{
      assert.deepEqual(JSON.parse(await readFile(request,'utf8')),{command,revision:state.revision})
      await badge(pt.wpBusy)
      assert.equal(await page.inputValue('#key'),'')
      assert.equal(await page.locator('dialog[open]').count(),0)
      Object.assign(state,changes,{revision:state.revision+1})
      await save()
      await rm(request)
      await page.click('#wp-refresh')
      await badge(state.live?pt.wpOn:pt.wpPaused)
    }
    const send=async(button,command,changes)=>{
      await page.click(button)
      await page.fill('#key',key)
      await page.click('#confirm')
      await page.waitForSelector('#authorize',{state:'hidden'})
      await complete(command,changes)
    }
    await badge(pt.wpReady)
    assert.equal(await page.isVisible('#wp-setup'),false)
    assert.equal(await page.getAttribute('[data-profile="shop"]','aria-pressed'),'true')
    await page.click('[data-profile="blog"]')
    assert.equal(await page.getAttribute('[data-profile="blog"]','aria-pressed'),'true')
    await page.click('[data-profile="shop"]')
    assert.equal(await page.textContent('#wp-install'),pt.wpInstall+' · '+pt.wpShop)
    await shot('wordpress-choose')
    await page.click('#wp-install')
    await page.fill('#key','invalid')
    await page.click('#confirm')
    await page.waitForFunction(error=>document.querySelector('#error').textContent===error,pt.badKey)
    await assert.rejects(readFile(request),{code:'ENOENT'})
    assert.equal(await page.inputValue('#key'),'')
    await page.click('#cancel')
    await send('#wp-install','shop',{profile:'shop',installed:true,version:'7.2',commerce:'11.4.1'})
    assert.equal(await page.isVisible('#wp-install'),false)
    assert.equal(await page.isVisible('#wp-visit'),false)
    await send('[data-wp="resume"]','resume',{live:true,https:true})
    assert.match(await page.textContent('#wp-tls'),/HTTPS · ✓/)
    assert.equal(await page.getAttribute('#wp-editor','href'),'https://loja.meusite.com.br/wp-admin/edit.php?post_type=product')
    assert.equal(await page.getAttribute('#wp-password','href'),'https://loja.meusite.com.br/wp-admin/profile.php')
    assert.equal(await page.getAttribute('#wp-admin','href'),'https://loja.meusite.com.br/wp-admin/')
    assert.equal(await page.getAttribute('#wp-visit','href'),'https://loja.meusite.com.br/')
    await page.click('nav a[href="#arquivos"]')
    await page.waitForSelector('#media-links:visible')
    assert.equal(await page.getAttribute('#media-library','href'),'https://loja.meusite.com.br/wp-admin/upload.php')
    assert.equal(await page.getAttribute('#media-add','href'),'https://loja.meusite.com.br/wp-admin/media-new.php')
    await page.click('nav a[href="#wordpress"]')
    await send('[data-wp="check"]','check',{failed:true,https:false})
    assert(await page.isVisible('#wp-secure-hint'))
    assert.match(await page.textContent('#wp-tls'),/HTTPS · !/)
    assert.equal(await page.textContent('#wp-alert'),pt.failed)
    await send('[data-wp="check"]','check',{failed:false,https:true})
    assert(!await page.isVisible('#wp-secure-hint'))
    await send('[data-wp="backup"]','backup',{backup:1798502400,failed:false})
    assert.notEqual(await page.textContent('#wp-last'),'—')
    assert.equal(await page.textContent('#wp-alert'),'')
    await shot('wordpress-shop')
    await page.setViewportSize({width:360,height:820})
    await fits()
    await shot('wordpress-mobile')
    for(const code of ['ar','de','ta','zh-Hans','pt-BR']){
      await page.selectOption('#lang',code)
      await page.waitForFunction(lang=>document.documentElement.lang===lang,code)
      await fits()
    }
    await send('[data-wp="pause"]','pause',{live:false})
    assert.equal(await page.isVisible('#wp-admin'),false)
    assert.equal(await page.getAttribute('#media-library','href'),null)
    assert.equal(await page.getAttribute('#media-add','href'),null)
    await fits()
    assert.ok(!await page.evaluate(secret=>[document.body.innerHTML,JSON.stringify(localStorage),
      JSON.stringify(sessionStorage)].some(s=>s.includes(secret)),key),'unexpected admin key retention')
    assert.deepEqual(errors,[])
    assert.deepEqual(external,[])
    console.log('OK – WordPress, install, rejected key, private inbox, pause/resume, verification, backup, mobile, RTL')
  }finally{
    await browser?.close()
    await panel?.close()
    await rm(base,{recursive:true,force:true})
  }
}
test().catch(error=>{console.error(error);process.exitCode=1})
