import { caddyfile } from './domain.mjs'
import { wordpress } from './wordpress.mjs'
import { fileManager } from './files.mjs'
import { bindLanguage, guidePath } from './language.mjs'
const $=s=>document.querySelector(s)
const dialog=$('#authorize'),form=$('#authorize form'),folder=$('#folder')
const cache=new Map([[document.documentElement.lang,JSON.parse($('#dictionary').content.textContent)]])
let locale=document.documentElement.lang, messages=cache.get(locale)
let command,id,errorCode='',copyStatus='',localMode=true,reading,lastUpdate,offline=false
let wpTicket
const wp=wordpress((action,revision,domain)=>{
  command='wordpress'
  wpTicket={command:action,revision}
  id=domain
  drawDialog()
  dialog.showModal()
})
wp.paint(locale,messages)
const manager=fileManager(action=>{
  command=action
  drawDialog()
  dialog.showModal()
},format)
manager.paint(locale,messages)

async function load(code){
  if(cache.has(code)) return cache.get(code)
  const response=await fetch('/lang/'+code+'.json',{signal:AbortSignal.timeout(10000)})
  if(!response.ok) throw Error()
  const result=await response.json()
  if(!Object.keys(messages).every(key=>typeof result[key]==='string')) throw Error()
  cache.set(code,result)
  return result
}
function paint(code,copy){
  locale=code
  messages=copy
  $('#language-error').textContent=''
  $('#chosen').textContent=$('#lang').value==='auto'?code:''
  for(const element of document.querySelectorAll('[data-t]')) element.textContent=copy[element.dataset.t]
  for(const element of document.querySelectorAll('[data-label]')){
    const {label,id}=element.dataset
    element.setAttribute('aria-label',copy[label]+(id?' '+id:''))
  }
  const date=new Intl.DateTimeFormat(code,{dateStyle:'short',timeStyle:'short',timeZone:'UTC'})
  for(const time of document.querySelectorAll('time')) time.textContent=date.format(new Date(time.dateTime))
  for(const el of document.querySelectorAll('[data-count]')) el.textContent=number(+el.dataset.count)
  $('#install-guide').href='https://github.com/rfosete-ai/oceanohub-community/blob/main/docs/'+guidePath(code)
  wp.paint(code,copy)
  manager.paint(code,copy)
  document.title=(!$('#arquivos').hidden?copy.files:!$('#wordpress').hidden?'WordPress':$('#dominio').hidden?copy.overview:copy.domain)+' · OceanoHub'
  drawMetrics()
  snippet(localMode,true)
  if(dialog.open) drawDialog()
}
const number=(value,options)=>new Intl.NumberFormat(locale,options).format(value)
const isolate=text=>'\u2068'+text+'\u2069'
function format(n){
  const scale=n>=1073741824?3:n>=1048576?2:n>=1024?1:0
  return isolate(number(n/1024**scale,{maximumFractionDigits:scale%2})+' '+['B','KiB','MiB','GiB'][scale])
}
function meter(k,n,caption){
  const card=$('#'+k)
  card.querySelector('strong').textContent=n===null?'—':number(n/100,{style:'percent'})
  card.querySelector('progress').value=n??0
  const sub=card.querySelector('.caption')
  sub.dir=n===null?'auto':'ltr'
  sub.textContent=caption
}
function drawMetrics(){
  $('#fresh').textContent=offline?messages.offline:!reading?messages.loading:'● '+messages.updated+' · '+lastUpdate.toLocaleTimeString(locale)
  if(!reading){
    for(const element of document.querySelectorAll('.caption')) element.textContent=messages.waiting
    return
  }
  const m=reading
  meter('cpu',m.cpu,m.cpu===null?messages.waiting:m.arch+' · '+m.os)
  meter('ram',100*m.ram/m.memory,format(m.ram)+' / '+format(m.memory))
  meter('disk',100*m.disk/m.capacity,format(m.disk)+' / '+format(m.capacity))
  const time=[Math.floor(m.uptime/3600),Math.floor(m.uptime%3600/60),m.uptime%60]
    .map(n=>number(n,{minimumIntegerDigits:2,useGrouping:false})).join(':')
  $('#machine').textContent='Rust · OceanoHub '+m.version+'  ·  '+messages.process+' '+format(m.rss)+'  ·  '+messages.uptime+' '+isolate(time)
}
async function sample(){
  try{
    const res=await fetch('/metrics',{signal:AbortSignal.timeout(4000)})
    if(!res.ok) throw Error()
    reading=await res.json()
    lastUpdate=new Date()
    offline=false
  }catch{offline=true}
  drawMetrics()
}
function navigate(){
  const hash=location.hash||'#resumo'
  document.querySelectorAll('nav a').forEach(a=>{
    a.classList.toggle('active',a.hash===hash)
    if(a.hash===hash) a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  })
  $('#resumo').hidden=['#dominio','#wordpress','#arquivos'].includes(hash)
  $('#arquivos').hidden=hash!=='#arquivos'
  $('#wordpress').hidden=hash!=='#wordpress'
  if(hash==='#wordpress'||hash==='#arquivos') wp.refresh()
  $('#dominio').hidden=hash!=='#dominio'
  document.title=(hash==='#arquivos'?messages.files:hash==='#wordpress'?'WordPress':hash==='#dominio'?messages.domain:messages.overview)+' · OceanoHub'
  if(hash==='#guia') $('#guia').open=true
  if(['#guia','#versoes','#servidor'].includes(hash)) $(hash).scrollIntoView()
  else window.scrollTo(0,0)
}
window.addEventListener('hashchange',navigate)
$('#reload').onclick=()=>location.reload()
function snippet(local,repaint=false){
  localMode=local
  $('#steps-local').hidden=!local
  $('#steps-public').hidden=local
  $('#choose-local').setAttribute('aria-pressed',String(local))
  $('#choose-public').setAttribute('aria-pressed',String(!local))
  $('#scope').textContent=local?messages.testScope:messages.publicScope
  $('#caption').textContent=local?messages.copyCommand:'Caddyfile'
  if(!repaint) copyStatus=''
  $('#copy-info').textContent=messages[copyStatus]||''
  $('#host-error').textContent=''
  $('#copy').disabled=false
  $('#host').removeAttribute('aria-invalid')
  try{
    $('#snippet').dir='ltr'
    $('#snippet').textContent=local?'python3 deploy/local_https.py':caddyfile($('#host').value)
  }catch{
    $('#copy').disabled=true
    $('#snippet').dir='auto'
    $('#snippet').textContent=$('#host').value?'—':messages.invalidHost
    if($('#host').value){
      $('#host-error').textContent=messages.invalidHost
      $('#host').setAttribute('aria-invalid','true')
    }
  }
}
$('#choose-local').onclick=()=>snippet(true)
$('#choose-public').onclick=()=>{snippet(false);$('#host').focus()}
$('#host').oninput=()=>snippet(false)
$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText($('#snippet').textContent)
    copyStatus='copied'
  }catch{copyStatus='manualCopy'}
  $('#copy-info').textContent=messages[copyStatus]
}
$('#cancel').onclick=()=>dialog.close()
dialog.onclose=()=>{form.reset();errorCode='';$('output').textContent='';$('#error').textContent=''}
function drawDialog(){
  const upload=command==='upload'
  $('#upload').hidden=!upload
  folder.required=$('#version').required=upload
  if(command==='read'||command==='edit'){
    $('#title').textContent=command==='read'?messages.openFiles:messages.publish+' · '+messages.folder
    $('#hint').textContent=command==='read'?messages.draftHint:messages.uploadHint+' '+messages.guideUndo
    $('#confirm').textContent=command==='read'?messages.openFiles:messages.publish
  }else if(command==='wordpress'){
    $('#title').textContent=wp.describe(wpTicket.command)
    $('#hint').textContent=isolate(id)+' · '+(wpTicket.command==='pause'?messages.wpHold:
      ['site','blog','shop'].includes(wpTicket.command)?messages.wpIntro:'WordPress')
    $('#confirm').textContent=messages.confirm
  }else{
    $('#title').textContent=upload?messages.new:messages[command]+' '+isolate(id)
    $('#hint').textContent=messages[command+'Hint']
    $('#confirm').textContent=upload?messages.publish:messages[command]
  }
  $('#error').textContent=messages[errorCode]||''
  drawFiles()
}
for(const button of document.querySelectorAll('[data-action]')) button.onclick=()=>{
  command=button.dataset.action
  id=button.dataset.id
  drawDialog()
  dialog.showModal()
}
const selected=()=>Array.from(folder.files,f=>({path:f.webkitRelativePath.split('/').slice(1).join('/'),file:f}))
function drawFiles(){
  const files=selected()
  $('output').textContent=!files.length?'':messages.files+' · '+number(files.length)+' · '+format(files.reduce((n,f)=>n+f.file.size,0))+'\n'+files.slice(0,1000).map(f=>isolate(f.path)).join('\n')
}
folder.onchange=drawFiles
form.onsubmit=async e=>{
  e.preventDefault()
  $('#confirm').disabled=true
  $('#cancel').disabled=true
  dialog.oncancel=e=>e.preventDefault()
  errorCode=''
  $('#error').textContent=''
  try{
    if(!$('#key').value.trim()) throw Error('badKey')
    const isWp=command==='wordpress'
    const readingDraft=command==='read'
    const data=isWp?wpTicket:readingDraft?{}:command==='edit'?manager.payload():{command,id}
    if(command==='upload'){
      if(!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test($('#version').value)) throw Error('badId')
      const list=selected()
      if(!list.some(f=>f.path==='index.html')) throw Error('missingIndex')
      if(list.length>1000||list.reduce((s,f)=>s+f.file.size,0)>8388608) throw Error('fileLimit')
      data.id=$('#version').value
      data.files=[]
      for(const {path,file} of list){
        const contentBase64=await new Promise((ok,fail)=>{
          const reader=new FileReader()
          reader.onload=()=>ok(reader.result.split(',')[1])
          reader.onerror=()=>fail(Error('fileRead'))
          reader.readAsDataURL(file)
        })
        data.files.push({path,contentBase64})
      }
    }
    const response=await fetch(isWp?'/wordpress':readingDraft?'/files':'/change',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+$('#key').value.trim()},body:JSON.stringify(data)})
    if(!response.ok) throw Error(response.headers.get('X-Oceano-Error')||'failed')
    if(isWp){dialog.close();await wp.refresh()}
    else if(readingDraft){manager.open(await response.json());dialog.close()}
    else {
      if(command==='edit'){manager.saved();history.replaceState(null,'','#versoes')}
      location.reload()
    }
  }catch(err){
    errorCode=Object.hasOwn(messages,err.message)?err.message:'failed'
    $('#error').textContent=messages[errorCode]
  }
  finally{$('#confirm').disabled=false;$('#cancel').disabled=false;dialog.oncancel=null;$('#key').value=''}
}

navigate()
bindLanguage($('#lang'),load,paint,()=>{ $('#language-error').textContent=messages.failed })
sample()
setInterval(sample,5000)
