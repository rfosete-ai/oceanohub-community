import { publicHost } from './domain.mjs'
import { languages, isLanguage } from './language.mjs'

// Official language pack slugs for the 41 display variants. No client-supplied flags.
export const wordpressLocales = Object.freeze({
  'ar':'ar', 'bn':'bn_BD', 'ca':'ca', 'zh-Hans':'zh_CN', 'zh-Hant':'zh_TW', 'cs':'cs_CZ',
  'da':'da_DK', 'nl':'nl_NL', 'en':'en_US', 'fil':'tl', 'fi':'fi', 'fr':'fr_FR',
  'de':'de_DE', 'el':'el', 'gu':'gu', 'he':'he_IL', 'hi':'hi_IN', 'hu':'hu_HU',
  'id':'id_ID', 'it':'it_IT', 'ja':'ja', 'ko':'ko_KR', 'ms':'ms_MY', 'mr':'mr',
  'nb':'nb_NO', 'fa':'fa_IR', 'pl':'pl_PL', 'pt-BR':'pt_BR', 'pa':'pa_IN', 'ro':'ro_RO',
  'ru':'ru_RU', 'es':'es_ES', 'sw':'sw', 'sv':'sv_SE', 'ta':'ta_IN', 'te':'te',
  'th':'th', 'tr':'tr_TR', 'uk':'uk', 'ur':'ur', 'vi':'vi'
})

const $ = selector => document.querySelector(selector)
const text = (selector,value) => { $(selector).textContent = value }
const labels = {site:'wpSite', blog:'wpBlog', shop:'wpShop', pause:'wpPause', resume:'wpResume', backup:'wpBackup', check:'wpCheck'}
const profiles = ['site','blog','shop']

// The dashboard never runs commands as root. Only the operator can attach a VM.
export function setupCommand(host, code='en') {
  if(!isLanguage(code) || !Object.hasOwn(wordpressLocales,code)) throw Error('Unknown language')
  const language=wordpressLocales[code]
  return 'sudo python3 -I deploy/wordpress/setup.py '+publicHost(host)+(language==='en_US'?'':' --locale '+language)
}

export function wordpress(confirm) {
  let copy, locale, view, selected = 'site', loading = false, failed = false
  let timer, generation = 0, copied = ''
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
      text('#wp-command',setupCommand(ip.value,installCode()))
      text('#wp-invalid','')
      ip.removeAttribute('aria-invalid')
      $('#wp-copy').disabled = false
    } catch {
      text('#wp-command','sudo python3 -I deploy/wordpress/setup.py …')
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
    $('#wp-setup').hidden = view !== null
    $('#wp-install-line').hidden = !view || installed
    $('#wp-install').disabled = locked
    text('#wp-install',describe(selected))
    text('#wp-memory',selected === 'shop' ? '≥ 2 GiB · WooCommerce' : '≥ 1 GiB · WordPress')
    for(const el of profilesList){
      el.setAttribute('aria-pressed',String(selected === el.dataset.profile))
      el.disabled = Boolean(view?.profile || view?.pending)
    }
    $('#wp-links').hidden = !view?.live || failed
    if(view?.live){
      const url = 'https://'+publicHost(view.domain)+'/'
      $('#wp-visit').href = url
      $('#wp-admin').href = url+'wp-admin/'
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
        if(view?.pending && !$('#wordpress').hidden && !document.hidden)
          timer=setTimeout(refresh,failed?8000:2500)
      }
    }
  }
  function request(command){
    if(!view || failed || loading || view.pending) return
    confirm(command,view.revision,view.domain)
  }
  for(const el of profilesList) el.onclick = () => {selected = el.dataset.profile;draw()}
  for(const el of actions) el.onclick = () => request(el.dataset.wp)
  $('#wp-install').onclick = () => request(selected)
  $('#wp-refresh').onclick = refresh
  ip.oninput=language.onchange=()=>{copied='';snippet()}
  $('#wp-copy').onclick=async()=>{
    try {
      await navigator.clipboard.writeText(setupCommand(ip.value,installCode()))
      copied='copied'
    }catch{copied='manualCopy'}
    snippet()
  }
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden && !$('#wordpress').hidden) refresh()
  })
  return {refresh, describe, paint(code,strings) {locale=code;copy=strings;copied='';draw()}}
}
