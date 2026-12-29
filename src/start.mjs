import { publicHost } from './domain.mjs'
import { isLanguage } from './language.mjs'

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

export const profiles = ['site','blog','shop']
const check = (code,profile) => {
  if(!isLanguage(code) || !Object.hasOwn(wordpressLocales,code) || !profiles.includes(profile))
    throw Error('Unknown language or profile')
  return wordpressLocales[code]
}

// Only a profile and the chosen language go to Playground, after the visitor clicks.
export function playground(profile,code){
  const url=new URL('https://playground.wordpress.net/')
  url.searchParams.set('storage','temp')
  url.searchParams.set('login','yes')
  url.searchParams.set('language',check(code,profile))
  if(profile==='shop') url.searchParams.set('plugin','woocommerce')
  return url.href
}

export function setupCommand(host,code='en',profile='site') {
  const lang=check(code,profile)
  return 'sudo python3 -I /opt/oceanohub/wordpress/guided.py '+publicHost(host)+
    ' --profile '+profile+' --locale '+lang
}

// Single-use command for a new server. Never interpret query parameters or shell fragments.
export function installCommand(host, code, profile, version, digest){
  if(!/^\d+\.\d+\.\d+$/.test(version) || !/^[a-f0-9]{64}$/.test(digest)) throw Error('Bad release')
  const domain=publicHost(host)
  const lang=check(code,profile)
  const url='https://github.com/rfosete-ai/oceanohub-community/releases/download/v'+version+'/install.sh'
  return "(set -eu; dir=$(mktemp -d /tmp/oceano-install.XXXXXXXX); "+
    "trap 'rm -f -- \"$dir/install.sh\"; rmdir -- \"$dir\"' EXIT; cd \"$dir\"; "+
    "curl -q -fsSL --proto '=https' --proto-redir '=https' -o install.sh "+url+
    " && echo '"+digest+"  install.sh' | sha256sum -c - && sudo bash install.sh --wordpress "+
    domain+' '+lang+' '+profile+')'
}

export function tunnel(host){
  return 'ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:3420:127.0.0.1:3420 '+
    '-L 127.0.0.1:8080:127.0.0.1:8080 ubuntu@'+publicHost(host)
}
