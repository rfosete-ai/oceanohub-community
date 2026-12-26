// Shared by the local panel and the standalone HTML planner. No external services.
export const languages = Object.freeze({
  "ar": "العربية",
  "bn": "বাংলা",
  "ca": "Català",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
  "cs": "Čeština",
  "da": "Dansk",
  "nl": "Nederlands",
  "en": "English",
  "fil": "Filipino",
  "fi": "Suomi",
  "fr": "Français",
  "de": "Deutsch",
  "el": "Ελληνικά",
  "gu": "ગુજરાતી",
  "he": "עברית",
  "hi": "हिन्दी",
  "hu": "Magyar",
  "id": "Bahasa Indonesia",
  "it": "Italiano",
  "ja": "日本語",
  "ko": "한국어",
  "ms": "Bahasa Melayu",
  "mr": "मराठी",
  "nb": "Norsk bokmål",
  "fa": "فارسی",
  "pl": "Polski",
  "pt-BR": "Português (Brasil)",
  "pa": "ਪੰਜਾਬੀ",
  "ro": "Română",
  "ru": "Русский",
  "es": "Español",
  "sw": "Kiswahili",
  "sv": "Svenska",
  "ta": "தமிழ்",
  "te": "తెలుగు",
  "th": "ไทย",
  "tr": "Türkçe",
  "uk": "Українська",
  "ur": "اردو",
  "vi": "Tiếng Việt"
})
export const isLanguage = code => typeof code === 'string' && Object.hasOwn(languages,code)
export const direction = code => ['ar','fa','he','ur'].includes(code) ? 'rtl' : 'ltr'
export const guidePath = code => code === 'pt-BR' ? 'NUVEM.md' : 'cloud/' + code + '.md'

export function detectLanguage(preferences) {
  for (const value of preferences ?? []) {
    if (typeof value !== 'string' || value.length > 90) continue
    let tag
    try { tag = new Intl.Locale(value.trim().replaceAll('_','-')) } catch { continue }
    const base = tag.language
    if (base === 'zh' || base === 'cmn') {
      const traditional = tag.script ? tag.script === 'Hant' : ['TW','HK','MO'].includes(tag.region)
      return traditional ? 'zh-Hant' : 'zh-Hans'
    }
    if (base === 'yue') return tag.script === 'Hans' ? 'zh-Hans' : 'zh-Hant'
    if (base === 'pt') return 'pt-BR'
    if (base === 'no' || base === 'nn') return 'nb'
    if (base === 'tl') return 'fil'
    if (isLanguage(base)) return base
  }
  return 'en'
}

export function fromHeader(value = '') {
  const tags = value.slice(0,2048).split(',').map(part => {
    const [tag,weight] = part.trim().split(/\s*;\s*/)
    const q = weight === undefined ? 1 : Number(weight.replace(/^q=/i,''))
    return {tag,q}
  })
  return detectLanguage(tags.filter(x => x.q > 0 && x.q <= 1)
    .sort((a,b) => b.q - a.q).map(x => x.tag))
}

const preference = 'oceanohub.language.v1'
const automatic = 'auto'
function stored() {
  for (const kind of ['localStorage','sessionStorage']) {
    try {
      const value = window[kind].getItem(preference)
      if (isLanguage(value)) return value
    } catch { /* Browser privacy settings or local file. */ }
  }
  return automatic
}

function savePreference(value) {
  // Only use session storage as fallback. A second copy would outlive a reset in another tab.
  let saved = false
  for (const kind of ['localStorage','sessionStorage']) {
    try {
      if (value === automatic || saved) window[kind].removeItem(preference)
      else window[kind].setItem(preference,value)
      saved = true
    } catch { /* Keep this choice in memory when storage is unavailable. */ }
  }
}

// A stale request must never override a more recent selection.
export function bindLanguage(select, load, render, report) {
  let choice = stored(), applied = automatic, revision = 0
  const auto = new Option('',automatic)
  select.replaceChildren(auto)
  for (const [code,name] of Object.entries(languages)) {
    const option = new Option(name,code)
    option.lang = code
    option.dir = direction(code)
    select.add(option)
  }
  async function refresh(next, persist = false) {
    const request = ++revision
    choice = isLanguage(next) ? next : automatic
    select.value = choice
    const code = choice === automatic
      ? detectLanguage([...(navigator.languages ?? []),navigator.language])
      : choice
    try {
      const messages = await load(code)
      if (request !== revision) return
      const html = document.documentElement
      html.lang = code
      html.dir = direction(code)
      select.setAttribute('aria-label',messages.language)
      auto.textContent = messages.auto
      select.lang = code
      select.dir = direction(code)
      select.title = messages.language + ' · ' + languages[code]
      select.dataset.language = code
      render(code,messages)
      applied = choice
      if (persist) savePreference(choice)
    } catch (error) {
      if (request !== revision) return
      choice = applied
      select.value = choice
      report(error)
    }
  }
  select.addEventListener('change',() => refresh(select.value,true))
  window.addEventListener('languagechange',() => {
    if (choice === automatic) refresh(automatic)
  })
  window.addEventListener('storage',event => {
    if (event.key === preference || event.key === null) refresh(stored())
  })
  window.addEventListener('pageshow',event => { if (event.persisted) refresh(stored()) })
  return refresh(choice)
}
