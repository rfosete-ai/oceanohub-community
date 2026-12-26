import {bindLanguage,guidePath} from './language.js'
import {catalogs} from './catalogs.js'
const $=id=>document.getElementById(id)
const dialog=document.querySelector('dialog')
const input=dialog.querySelector('input')
const names=['Atlas','Coral','Marea'],colors=['sky','sun','mint']
let versions,live,next,t,locale,action,target
function reset(){
  versions=[{id:'atlas-v2',theme:1},{id:'atlas-v1',theme:0}]
  live=versions[0]
  next=3
}
function el(tag,text){
  const node=document.createElement(tag)
  node.textContent=text
  return node
}
function render(){
  $('live').textContent=live.id
  $('preview').className=colors[live.theme]
  $('preview').querySelector('strong').textContent=names[live.theme]
  $('metrics').replaceChildren()
  const fmt=new Intl.NumberFormat(locale,{style:'percent'})
  for(const [key,value] of [['cpu',9+live.theme*4],['memory',27+live.theme*6],['disk',12+versions.length]]){
    const card=el('article',t[key])
    const bar=el('progress','')
    bar.max=100
    bar.value=value
    bar.setAttribute('aria-label',t[key])
    card.append(el('strong',fmt.format(value/100)),bar)
    $('metrics').append(card)
  }
  $('list').replaceChildren()
  for(const item of versions){
    const row=el('div','')
    row.className='release'
    row.append(el('bdi',item.id))
    if(item===live){
      const badge=el('span',t.active)
      badge.className='badge'
      row.append(badge)
    }else for(const op of ['activate','remove']){
      const btn=el('button',t[op])
      btn.setAttribute('aria-label',t[op]+' '+item.id)
      btn.onclick=()=>ask(op,item)
      row.append(btn)
    }
    $('list').append(row)
  }
  $('publish').disabled=versions.length>=50
}
function ask(op,item){
  action=op
  target=item
  $('title').textContent=op==='publish'?t.new:t[op]+' · '+item.id
  $('field').hidden=input.disabled=op!=='publish'
  input.value='atlas-v'+next
  $('error').textContent=''
  $('confirm').textContent=t[op]
  dialog.showModal()
  if(!input.disabled) input.select()
}
dialog.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  if(action==='publish'){
    if(versions.some(v=>v.id.toLowerCase()===input.value.toLowerCase())){
      $('error').textContent=t.badId
      return
    }
    live={id:input.value,theme:(next++-1)%3}
    versions.unshift(live)
  }else if(action==='activate')live=target
  else versions=versions.filter(v=>v!==target)
  dialog.close()
  render()
}
$('cancel').onclick=()=>dialog.close()
$('publish').onclick=()=>ask('publish')
$('reset').onclick=()=>{reset();render()}
$('open').onclick=()=>{
  const preview=$('preview')
  const expanded=preview.classList.toggle('large')
  $('open').setAttribute('aria-expanded',String(expanded))
}
reset()
bindLanguage($('lang'),async code=>catalogs[code],(code,labels)=>{
  locale=code
  t=labels
  document.querySelectorAll('[data-t]').forEach(node=>node.textContent=t[node.dataset.t])
  $('guide').href='https://github.com/rfosete-ai/oceanohub-community/blob/main/docs/'+guidePath(code)
  document.title='OceanoHub · '+t.demo
  render()
},()=>{$('live').textContent='⚠'})
