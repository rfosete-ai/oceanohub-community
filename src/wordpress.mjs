import { publicHost } from './domain.mjs'
import { languages } from './language.mjs'
import { playground, profiles, setupCommand } from './start.mjs'

const $ = selector => document.querySelector(selector)
const text = (selector,value) => { $(selector).textContent = value }
const labels = {site:'wpSite', blog:'wpBlog', shop:'wpShop', pause:'wpPause', resume:'wpResume', backup:'wpBackup', check:'wpCheck'}
export { setupCommand, wordpressLocales } from './start.mjs'

export function wordpress(confirm) {
  let copy, locale, view, selected = 'site', loading = false, failed = false
  let timer, generation = 0, copied = '', picked = false
  const profilesList = document.querySelectorAll('[data-profile]')
  const actions = document.querySelectorAll('[data-wp]')
  const ip = $('#wp-host'), language = $('#wp-language')
  const automatic = new Option('', 'auto')
  language.replaceChildren(automatic,...Object.entries(languages).map(([key,name])=>new Option(name,key)))
  const installCode = () => language.value === 'auto' ? locale : language.value

  function describe(command) {
    return profiles.includes(command) ? copy.wpInstall+' · '+copy[labels[command]] : copy[labels[command]]
  }
  function snippet() {
    text('#wp-copy-result',copy[copied] || '')
    try {
      text('#wp-command',setupCommand(ip.value,installCode(),selected))
      text('#wp-invalid','')
      ip.removeAttribute('aria-invalid')
      $('#wp-copy').disabled = false
    } catch {
      text('#wp-command',copy.host+' …')
      text('#wp-invalid',ip.value ? copy.invalidHost : '')
      ip.setAttribute('aria-invalid',String(Boolean(ip.value)))
      $('#wp-copy').disabled = true
    }
  }
  function draw() {
    if(!copy) return
    automatic.textContent=copy.auto+' · '+languages[locale]
    const installed = !!view?.installed
    const locked = failed || loading || !view || view.pending
    if(view?.profile) selected = view.profile
    else if(!picked && profiles.includes(view?.preferred)) selected = view.preferred
    $('#wp-install-line').setAttribute('aria-busy', String(!!view?.pending))
    $('#wp-manage').setAttribute('aria-busy', String(!!view?.pending))
    const key = failed ? 'offline' : view === undefined ? 'loading' : !view ? 'prepare' :
      view.pending ? 'wpBusy' : !installed ? 'wpReady' : view.live ? 'wpOn' : 'wpPaused'
    text('#wp-badge',copy[key])
    text('#wp-name',view?.domain || 'WordPress')
    text('#wp-alert',failed || (view?.failed && !view.pending) ? copy.failed : '')
    $('#wp-refresh').disabled = loading
    $('#wp-choice').hidden = installed || failed || view === undefined
    $('#wp-manage').hidden = !installed || failed
    $('#wp-setup').hidden = $('#wp-remote').hidden = $('#wp-try').hidden = view !== null
    $('#wp-preview').href = playground(selected,installCode())
    $('#welcome').hidden = installed
    $('#wp-install-line').hidden = !view || installed
    $('#wp-install').disabled = locked
    text('#wp-install',describe(selected))
    text('#wp-memory',selected === 'shop' ? '≥ 2 GiB · WooCommerce' : '≥ 1 GiB · WordPress')
    for(const el of profilesList){
      el.setAttribute('aria-pressed',String(selected === el.dataset.profile))
      el.disabled = Boolean(view?.profile || view?.pending)
    }
    $('#wp-links').hidden = !view?.live || failed
    const mediaReady = !!(view?.live && installed && !failed)
    $('#wp-shortcuts').hidden=$('#wp-health').hidden=$('#media-links').hidden=!mediaReady
    text('#wp-tls','HTTPS · '+(view?.https===true?'✓ '+copy.wpOn:view?.https===false?'! '+copy.wpCheck:copy.wpCheck))
    $('#wp-secure-hint').hidden=view?.https!==false
    $('#media-setup').hidden=mediaReady
    text('#media-state', mediaReady ? view.domain : copy[key])
    if(!mediaReady){
      for(const link of ['#media-library','#media-add','#wp-admin','#wp-visit','#wp-health','#wp-editor','#wp-password']) $(link).removeAttribute('href')
    }else{
      const url = 'https://'+publicHost(view.domain)+'/'
      $('#media-library').href=url+'wp-admin/upload.php'
      $('#media-add').href=url+'wp-admin/media-new.php'
      $('#wp-visit').href = url
      $('#wp-admin').href = url+'wp-admin/'
      $('#wp-health').href = url+'wp-admin/site-health.php'
      $('#wp-password').href = url+'wp-admin/profile.php'
      $('#wp-editor').href = url+'wp-admin/'+({site:'edit.php?post_type=page',blog:'post-new.php',shop:'edit.php?post_type=product'})[view.profile]
      text('#wp-editor',copy.editFile+' · '+copy[labels[view.profile]]+' ↗')
    }
    if(installed){
      text('#wp-profile',copy[labels[view.profile]])
      text('#wp-version',view.version || '—')
      text('#wp-commerce',view.commerce || '—')
      text('#wp-last',view.backup ? new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short'}).format(view.backup*1000) : '—')
      for(const el of actions){
        el.disabled = locked
        el.hidden = el.dataset.wp === (view.live?'resume':'pause')
      }
    }
    snippet()
  }
  async function refresh(){
    clearTimeout(timer)
    const seq = ++generation
    loading=true
    $('#wp-refresh').disabled=true
    try {
      const response=await fetch('/wordpress',{signal:AbortSignal.timeout(6000),cache:'no-store'})
      if(!response.ok) throw Error()
      const state=await response.json()
      if(state) publicHost(state.domain)
      if(seq!==generation) return
      view=state
      failed=false
    } catch {
      if(seq!==generation) return
      failed=true
    } finally {
      if(seq===generation){
        loading=false
        draw()
        if(view?.pending && (!$('#wordpress').hidden || !$('#arquivos').hidden) && !document.hidden)
          timer=setTimeout(refresh,failed?8000:2500)
      }
    }
  }
  function request(command){
    if(!view || failed || loading || view.pending) return
    confirm(command,view.revision,view.domain)
  }
  for(const el of document.querySelectorAll('[data-start]')) el.onclick=()=>{
    picked=true
    selected=el.dataset.start
    copied=''
    draw()
    location.hash='#wordpress'
  }
  for(const el of profilesList) el.onclick = () => {picked=true;selected = el.dataset.profile;copied='';draw()}
  for(const el of actions) el.onclick = () => request(el.dataset.wp)
  $('#wp-install').onclick = () => request(selected)
  $('#wp-refresh').onclick = refresh
  ip.oninput=()=>{copied='';snippet()}
  language.onchange=()=>{copied='';draw()}
  $('#wp-copy').onclick=async()=>{
    try {
      await navigator.clipboard.writeText(setupCommand(ip.value,installCode(),selected))
      copied='copied'
    }catch{copied='manualCopy'}
    snippet()
  }
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden && (!$('#wordpress').hidden || !$('#arquivos').hidden)) refresh()
  })
  return {refresh, describe, paint(code,strings) {locale=code;copy=strings;copied='';draw()}}
}
