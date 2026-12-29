// Exercise the downloaded file with all outbound requests blocked.
const assert=require('node:assert/strict')
const {createHash}=require('node:crypto')
const {readFile}=require('node:fs/promises')
const {join,resolve}=require('node:path')
const {pathToFileURL}=require('node:url')
const {chromium}=require('playwright')

async function run(){
  if(!process.env.OCEANO_BROWSER)throw Error('Set OCEANO_BROWSER to an installed browser')
  const {languages,direction,guidePath}=await import('../src/language.mjs')
  const {wordpressLocales}=await import('../src/start.mjs')
  const source=process.argv[2]?resolve(process.argv[2]):join(__dirname,'../docs/start.html')
  const shell=process.argv[3]?resolve(process.argv[3]):join(__dirname,'../deploy/bootstrap.sh')
  const digest=createHash('sha256').update((await readFile(shell,'utf8')).replaceAll('\r\n','\n')).digest('hex')
  const version=(await readFile(join(__dirname,'../Cargo.toml'),'utf8')).match(/^version = "([0-9.]+)"/m)[1]
  const release='https://github.com/rfosete-ai/oceanohub-community/releases/download/v'+version+'/'
  const browser=await chromium.launch({executablePath:process.env.OCEANO_BROWSER,headless:true,chromiumSandbox:true})
  try{
    const ctx=await browser.newContext({locale:'pt-BR',viewport:{width:1366,height:860}})
    const page=await ctx.newPage(),failures=[]
    const capture=async name=>{
      if(process.env.OCEANO_WP_CAPTURES)await page.screenshot({path:join(process.env.OCEANO_WP_CAPTURES,name+'.png'),fullPage:true})
    }
    page.setDefaultTimeout(6000)
    page.on('pageerror',e=>failures.push(e.message))
    page.on('console',msg=>{if(msg.type()==='error')failures.push(msg.text())})
    await ctx.route(/^https?:/,route=>{failures.push(route.request().url());return route.abort()})
    await page.goto(pathToFileURL(source).href)
    await page.waitForSelector('html[lang="pt-BR"] #play[href]')
    assert.equal(await page.getAttribute('#windows','href'),release+'oceanohub-community-'+version+'-windows-x64.zip')
    assert.equal(await page.getAttribute('#planner','href'),release+'oceanohub-planner.html')
    assert.equal(await page.isVisible('#host'),false)
    for(const mode of ['site','blog','shop']){
      await page.click('[data-mode="'+mode+'"]')
      const link=new URL(await page.getAttribute('#play','href'))
      assert.equal(link.origin,'https://playground.wordpress.net')
      assert.equal(link.searchParams.get('language'),'pt_BR')
      assert.equal(link.searchParams.get('storage'),'temp')
      assert.equal(link.searchParams.get('plugin'),mode==='shop'?'woocommerce':null)
      assert.equal(await page.locator('[aria-pressed="true"]').count(),1)
    }
    await page.mouse.move(1,1)
    await capture('start')
    await page.setViewportSize({width:390,height:844})
    await capture('start-mobile')
    await page.click('#remote summary')
    assert.equal(await page.textContent('#memory'),'≥ 2 GiB')
    for(const host of ['localhost','127.0.0.1','example.org','x.com;whoami','https://host.com/','x.br$(id)','loja.local']){
      await page.fill('#host',host)
      assert.equal(await page.getAttribute('#host','aria-invalid'),'true',host)
      assert.equal(await page.isDisabled('#review'),true)
      assert.equal(await page.textContent('#script'),'')
    }
    const host='loja.meusite.com.br'
    await page.fill('#host',host)
    assert.equal(await page.isVisible('#commands'),false)
    await page.check('#review')
    assert.equal(await page.isVisible('#commands'),true)
    assert.equal(await page.textContent('#login'),'ssh ubuntu@'+host)
    const script=await page.textContent('#script')
    assert(script.includes(release+'install.sh') && script.includes(digest+'  install.sh'))
    assert(script.indexOf('sha256sum -c -')<script.indexOf('sudo bash'))
    assert(script.endsWith('--wordpress '+host+' pt_BR shop)'))
    const ssh=await page.textContent('#ssh')
    assert(ssh.endsWith('ubuntu@'+host))
    for(const port of [3420,8080])assert(ssh.includes('-L 127.0.0.1:'+port+':127.0.0.1:'+port))
    for(const href of await page.locator('a').evaluateAll(nodes=>nodes.map(n=>n.href)))assert(!href.includes(host))
    await page.fill('#host','outro.meusite.com.br')
    assert(!await page.isChecked('#review'))
    await page.check('#review')
    await page.click('[data-mode="blog"]')
    assert(!await page.isChecked('#review'))
    assert.equal(await page.textContent('#memory'),'≥ 1 GiB')
    await page.setViewportSize({width:320,height:780})
    for(const code of Object.keys(languages)){
      await page.selectOption('#lang',code)
      await page.waitForSelector('html[lang="'+code+'"][dir="'+direction(code)+'"]')
      assert(!await page.isVisible('#commands'),code)
      assert((await page.getAttribute('#cloud','href')).endsWith('/docs/'+guidePath(code)))
      await page.check('#review')
      assert((await page.textContent('#script')).endsWith(' '+wordpressLocales[code]+' blog)'),code)
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,code)
      assert.equal(await page.evaluate(()=>[...document.querySelectorAll('[data-t]')].every(n=>n.textContent.trim())),true,code)
    }
    await page.reload()
    assert.equal(await page.inputValue('#host'),'')
    assert(!await page.isVisible('#commands'))
    assert.deepEqual(failures,[])
    console.log('Starter OK, '+Object.keys(languages).length+' locales, 3 profiles, private SSH, digest, no HTTP requests')
  } finally {await browser.close()}
}
run().catch(err=>{console.error(err);process.exitCode=1})
