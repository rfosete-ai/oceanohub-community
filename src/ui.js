import { caddyfile } from './domain.mjs'
const $=s=>document.querySelector(s)
function format(n){
  if(n>=1073741824) return (n/1073741824).toFixed(1)+' GiB'
  if(n>=1048576) return Math.round(n/1048576)+' MiB'
  return n>=1024?(n/1024).toFixed(1)+' KiB':n+' B'
}
function meter(k,n,caption){
  const card=$('#'+k)
  card.querySelector('strong').textContent=n===null?'—':Math.round(n)+'%'
  card.querySelector('progress').value=n??0
  card.querySelector('span').textContent=caption
}
async function sample(){
  try{
    const m=await (await fetch('/metrics',{signal:AbortSignal.timeout(4000)})).json()
    meter('cpu',m.cpu,m.cpu===null?'Aguardando a segunda amostra':m.arch+' · '+m.os)
    meter('ram',100*m.ram/m.memory,format(m.ram)+' de '+format(m.memory))
    meter('disk',100*m.disk/m.capacity,format(m.disk)+' de '+format(m.capacity))
    $('#machine').textContent='Node '+m.node+'  ·  Processo '+format(m.rss)+'  ·  Ativo há '+Math.floor(m.uptime/3600)+'h '+Math.floor(m.uptime%3600/60)+'min'
    $('#fresh').textContent='● Atualizado às '+new Date().toLocaleTimeString('pt-BR')
  }catch{$('#fresh').textContent='Sem conexão · dados anteriores'}
}
sample()
setInterval(sample,5000)
const dialog=$('dialog'),form=$('form'),folder=$('#folder')
let command,id
function navigate(){
  const hash=location.hash||'#resumo'
  document.querySelectorAll('nav a').forEach(a=>{
    a.classList.toggle('active',a.hash===hash)
    if(a.hash===hash) a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  })
  $('#resumo').hidden=hash==='#dominio'
  $('#dominio').hidden=hash!=='#dominio'
  document.title=(hash==='#dominio'?'Domínio e HTTPS':'Visão geral')+' · OceanoHub'
  if(hash==='#guia') $('#guia').open=true
  if(['#guia','#versoes','#servidor'].includes(hash)) $(hash).scrollIntoView()
  else window.scrollTo(0,0)
}
navigate()
window.addEventListener('hashchange',navigate)
$('#reload').onclick=()=>location.reload()
function snippet(local){
  $('#steps-local').hidden=!local
  $('#steps-public').hidden=local
  $('#choose-local').setAttribute('aria-pressed',String(local))
  $('#choose-public').setAttribute('aria-pressed',String(!local))
  $('#scope').textContent=local?'O teste usa localhost. Nenhuma alteração de DNS ou de confiança do sistema.':'Revise o bloco antes de usá-lo em /etc/caddy/Caddyfile. O endereço digitado fica neste navegador.'
  $('#caption').textContent=local?'Terminal':'Caddyfile'
  $('#copy-info').textContent=$('#host-error').textContent=''
  $('#copy').disabled=false
  $('#host').removeAttribute('aria-invalid')
  try{
    $('#snippet').textContent=local?'python3 deploy/local_https.py':caddyfile($('#host').value)
  }catch(err){
    $('#copy').disabled=true
    $('#snippet').textContent='Informe um domínio válido para gerar o bloco.'
    if($('#host').value){
      $('#host-error').textContent=err.message
      $('#host').setAttribute('aria-invalid','true')
    }
  }
}
snippet(true)
$('#choose-local').onclick=()=>snippet(true)
$('#choose-public').onclick=()=>{snippet(false);$('#host').focus()}
$('#host').oninput=()=>snippet(false)
$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText($('#snippet').textContent)
    $('#copy-info').textContent='Copiado.'
  }catch{
    $('#copy-info').textContent='Selecione e copie o texto acima.'
  }
}
$('#cancel').onclick=()=>dialog.close()
dialog.onclose=()=>{form.reset();$('output').textContent='';$('#error').textContent=''}
for(const button of document.querySelectorAll('[data-action]'))button.onclick=()=>{
  command=button.dataset.action
  id=button.dataset.id
  const upload=command==='upload'
  $('#upload').hidden=!upload
  folder.required=$('#version').required=upload
  $('#title').textContent=upload?'Nova publicação':(command==='activate'?'Ativar ':'Excluir ')+id
  $('#hint').textContent=upload?'A pasta será publicada imediatamente. Confira se contém apenas arquivos públicos.':command==='activate'?'Os visitantes passarão a ver esta versão.':'A exclusão desta versão é definitiva.'
  $('#confirm').textContent=upload?'Publicar':command==='activate'?'Ativar':'Excluir'
  dialog.showModal()
}
const selected=()=>Array.from(folder.files,f=>({path:f.webkitRelativePath.split('/').slice(1).join('/'),file:f}))
folder.onchange=()=>{
  const files=selected()
  $('output').textContent=files.length+(files.length===1?' arquivo · ':' arquivos · ')+format(files.reduce((n,f)=>n+f.file.size,0))+'\n'+files.slice(0,1000).map(f=>f.path).join('\n')
}
form.onsubmit=async e=>{
  e.preventDefault()
  $('#confirm').disabled=true
  $('#cancel').disabled=true
  dialog.oncancel=e=>e.preventDefault()
  $('#error').textContent=''
  try{
    const data={command,id}
    if(command==='upload'){
      const list=selected()
      if(!list.some(f=>f.path==='index.html')) throw Error('A pasta precisa ter index.html na raiz.')
      if(list.length>1000||list.reduce((s,f)=>s+f.file.size,0)>8388608) throw Error('Limite de 8 MiB e 1.000 arquivos.')
      data.id=$('#version').value
      data.files=[]
      for(const {path,file} of list){
        const contentBase64=await new Promise((ok,fail)=>{
          const reader=new FileReader()
          reader.onload=()=>ok(reader.result.split(',')[1])
          reader.onerror=()=>fail(Error('Falha ao ler arquivo'))
          reader.readAsDataURL(file)
        })
        data.files.push({path,contentBase64})
      }
    }
    const response=await fetch('/change',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+$('#key').value.trim()},body:JSON.stringify(data)})
    if(!response.ok) throw Error(await response.text())
    location.reload()
  }catch(err){$('#error').textContent=err.message}
  finally{$('#confirm').disabled=false;$('#cancel').disabled=false;dialog.oncancel=null;$('#key').value=''}
}
