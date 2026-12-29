// A draft is an in-memory copy of one public site. Nothing here maps to a server path.
const $ = id => document.getElementById(id)
const limit = 8 * 1024 * 1024
const allowed = /\.(html|css|js|json|png|jpg|jpeg|svg|webp|ico|woff2|txt)$/
const editable = /\.(html|css|js|json|svg|txt)$/
const encoder = new TextEncoder()
const sizeOf = data => data.length / 4 * 3 - (data.endsWith('==') ? 2 : data.endsWith('=') ? 1 : 0)
const total = items => Array.from(items.values()).reduce((sum,data)=>sum+sizeOf(data),0)
const parent = path => path.slice(0,path.lastIndexOf('/')+1)
const nameOf = path => path.slice(path.lastIndexOf('/')+1)
const decode = data => Uint8Array.from(atob(data),ch=>ch.charCodeAt(0))
function encode(data){
  let text = ''
  for(let i=0;i<data.length;i+=32768) text += String.fromCharCode(...data.subarray(i,i+32768))
  return btoa(text)
}

// Align with src/files.rs. The Rust caller always revalidates the complete batch.
export function validateNames(paths, folders=[]){
  const key = path => path.toLowerCase()
  const files = new Set(paths.map(key))
  if(files.size !== paths.length) throw Error('badPath')
  const check = (path,dir) => {
    if(path.length>1024 || (!dir && !allowed.test(path))) throw Error('badPath')
    let prefix = ''
    for(const part of path.split('/')){
      if(!part || part.length>255 || part.startsWith('.') || /[. ]$/.test(part) ||
         /[\0-\x1f\x7f\\:"<>|?*\u202a-\u202e\u2066-\u2069]/.test(part) ||
         /^(node_modules)$/i.test(part) ||
         /^(?:con|prn|aux|nul|conin\$|conout\$|(?:com|lpt)[1-9¹²³])$/i.test(part.split('.')[0].trimEnd()))
        throw Error('badPath')
      prefix += part
      if((dir || prefix !== path) && files.has(key(prefix))) throw Error('badPath')
      prefix += '/'
    }
  }
  for(const path of paths) check(path,false)
  for(const path of folders) check(path,true)
}

export function starterPage(title, body, locale, dir) {
  const escape = value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  return '<!doctype html>\n<html lang="'+escape(locale)+'" dir="'+escape(dir)+'">\n'+
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n'+
    '<title>'+escape(title)+'</title>\n<style>body{margin:0;background:#f1f7fa;color:#12283e;font:1.15rem/1.7 system-ui,sans-serif}main{max-width:45rem;margin:12vh auto;padding:2rem;overflow-wrap:anywhere}h1{font-size:clamp(2rem,7vw,4.5rem);line-height:1.08;letter-spacing:-.035em}h1:before{content:"";display:block;width:3rem;height:.4rem;border-radius:1rem;background:#00877c;margin-bottom:1.5rem}p{white-space:pre-wrap}</style>\n'+
    '<main><h1>'+escape(title)+'</h1><p>'+escape(body)+'</p></main>\n</html>\n'
}

// Never parse a user site into the dashboard DOM, even in a detached document.
// Only our exact generated markup can be changed with the simple page form.
export function readStarter(html){
  const fields=html.match(/^<!doctype html>\n<html lang="([a-zA-Z-]{2,16})" dir="(rtl|ltr)">[\s\S]*?\n<main><h1>([^<]+)<\/h1><p>([^<]*)<\/p><\/main>\n<\/html>\n$/)
  if(!fields) return
  const decodeText=s=>s.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&amp;','&')
  const [,lang,dir,a,b]=fields,title=decodeText(a),body=decodeText(b)
  if(starterPage(title,body,lang,dir)===html) return {title,body,lang,dir}
}

export function fileManager(authorize,format){
  let copy, locale, base, id, items, current, mode, original, modified=false, adding=false, error=''
  let example, simple
  const folders = new Set()
  const dialog=$('file-dialog'), field=$('file-path'), body=$('file-text')
  const prevent = event=>{event.preventDefault();event.returnValue=true}
  function dirty(value){
    modified=value
    if(value) window.addEventListener('beforeunload',prevent)
    else window.removeEventListener('beforeunload',prevent)
  }
  function reset(){
    items=undefined
    folders.clear()
    dirty(false)
    draw()
  }
  function commit(next){
    if(next.size>1000 || total(next)>limit) throw Error('fileLimit')
    validateNames([...next.keys()],folders)
    items=next
    dirty(true)
    error=''
    draw()
  }
  function line(kind,content){
    const node=document.createElement(kind)
    node.textContent=content
    return node
  }
  function button(label,action,path){
    const node=line('button',label)
    node.type='button'
    if(path) node.setAttribute('aria-label',label+' · '+path)
    node.onclick=action
    node.disabled=adding
    return node
  }
  function enter(path){
    current=path
    error=''
    draw()
  }
  function download(path){
    const file=new Blob([decode(items.get(path))],{type:'application/octet-stream'})
    const a=document.createElement('a')
    a.href=URL.createObjectURL(file)
    a.download=nameOf(path)
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  }
  function draw(){
    $('open-files').hidden=!!items
    $('file-work').hidden=!items
    if(!items) return
    const paths=[...items.keys()]
    const stat=new Intl.NumberFormat(locale).format(items.size)+' · '+format(total(items))+' / 8 MiB'
    $('file-stat').textContent=stat
    $('file-state').textContent=modified?copy.draft:(id||copy.empty)
    $('file-error').textContent=copy[error]||''
    $('publish-files').disabled=adding || !modified
    const home=items.get('index.html')
    simple=undefined
    if(home && home!==example && home.length<1400000){
      try{simple=readStarter(new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(decode(home)))}catch{}
    }
    $('new-page').hidden=!!current || (home!==undefined && home!==example && !simple)
    $('new-page').textContent=(simple?copy.editFile:'+')+' '+copy.wpSite
    for(const selector of ['new-page','new-file','new-folder','file-picker','discard-files'])
      $(selector).disabled=adding
    const crumbs=$('file-location')
    crumbs.replaceChildren(button(copy.folder,()=>enter('')))
    let location=''
    for(const part of current.split('/').filter(Boolean)){
      location+=part+'/'
      const to=location
      crumbs.append(line('span','/'),button(part,()=>enter(to)))
    }
    const rows=$('file-rows')
    rows.replaceChildren()
    const dirs=new Set()
    for(const path of [...paths,...[...folders].map(f=>f+'/')]){
      if(!path.startsWith(current))continue
      const rest=path.slice(current.length)
      if(rest.includes('/')) dirs.add(rest.split('/')[0])
    }
    for(const part of [...dirs].sort()){
      const row=document.createElement('li')
      row.append(button('▸ '+part+'/',()=>enter(current+part+'/')))
      rows.append(row)
    }
    for(const path of paths.filter(p=>parent(p)===current).sort()){
      const row=document.createElement('li')
      const info=document.createElement('div')
      const name=line('bdi',nameOf(path))
      name.dir='ltr'
      info.append(name,line('small',format(sizeOf(items.get(path)))))
      const tools=document.createElement('div')
      tools.className='file-actions'
      if(editable.test(path)) tools.append(button(copy.editFile,()=>edit('editFile',path),path))
      if(path!=='index.html') tools.append(button(copy.rename,()=>edit('rename',path),path))
      tools.append(button(copy.download,()=>download(path),path))
      if(path!=='index.html') tools.append(button(copy.remove,()=>edit('remove',path),path))
      row.append(info,tools)
      rows.append(row)
    }
  }
  function labels(){
    $('file-title').textContent=mode==='page'?copy.wpSite:mode==='discard'?copy.discardHint:copy[mode]
    $('file-name').textContent=mode==='page'?copy.name:copy.name+' · '+copy.folder
    $('file-body').textContent=copy.content
    $('file-ok').textContent=mode==='remove'?copy.remove:copy.confirm
    $('file-problem').textContent=''
  }
  function edit(action,path=''){
    mode=action
    original=path
    field.value=path || (mode==='page'?'':current)
    field.readOnly=['remove','editFile'].includes(mode)
    field.required=mode!=='discard'
    $('file-path-label').hidden=mode==='discard'
    $('file-text-label').hidden=!['page','newFile','editFile'].includes(mode)
    field.placeholder=mode==='page'?'':mode==='newFolder'?'images':'images/banner.txt'
    body.value=''
    if(mode==='page' && simple){field.value=simple.title;body.value=simple.body}
    if(mode==='editFile'){
      try{ body.value=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(decode(items.get(path))) }
      catch{error='fileRead';draw();return}
    }
    labels()
    dialog.showModal()
    if(action==='editFile') body.focus()
  }
  $('file-form').onsubmit=e=>{
    e.preventDefault()
    try{
      if(mode==='discard') reset()
      else if(mode==='newFolder'){
        const path=field.value
        validateNames([...items.keys()],[path])
        folders.add(path)
        enter(path+'/')
      }else{
        const next=new Map(items)
        const path=mode==='page'?'index.html':field.value
        if(original) next.delete(original)
        if(mode!=='remove'){
          if(next.has(path) && !(mode==='page' && (next.get(path)===example || simple))) throw Error('badPath')
          if(mode==='rename') next.set(path,items.get(original))
          else {
            if(mode==='page' && !field.value.trim()) throw Error('badPath')
            if(mode==='page' && body.value.length>100000) throw Error('fileLimit')
            const text=mode==='page'?starterPage(field.value.trim(),body.value,simple?.lang||locale,simple?.dir||document.documentElement.dir):body.value
            if(text.length>limit) throw Error('fileLimit')
            next.set(path,encode(encoder.encode(text)))
          }
        }
        commit(next)
        if(mode!=='remove') enter(parent(path))
      }
      dialog.close()
    }catch(err){$('file-problem').textContent=copy[err.message]||copy.failed}
  }
  $('file-cancel').onclick=()=>dialog.close()
  dialog.onclose=()=>{field.value='';body.value=''}
  $('open-files').onclick=()=>authorize('read')
  $('new-page').onclick=()=>edit('page')
  $('new-folder').onclick=()=>edit('newFolder')
  $('new-file').onclick=()=>edit('newFile')
  $('discard-files').onclick=()=>modified?edit('discard'):reset()
  $('publish-files').onclick=()=>{
    if(!items.has('index.html')) {error='missingIndex';draw();return}
    authorize('edit')
  }
  $('file-picker').onchange=async e=>{
    const files=Array.from(e.target.files)
    e.target.value=''
    if(!files.length || adding || !items)return
    adding=true
    draw()
    try {
      if(items.size+files.length>1000 || files.reduce((sum,f)=>sum+f.size,total(items))>limit)
        throw Error('fileLimit')
      const paths=files.map(f=>current+f.name)
      validateNames([...items.keys(),...paths],folders)
      const next=new Map(items)
      for(const [index,file] of files.entries())
        next.set(paths[index],encode(new Uint8Array(await file.arrayBuffer())))
      commit(next)
    }catch(err){error=Object.hasOwn(copy,err.message)?err.message:'fileRead'}
    finally{adding=false;draw()}
  }
  return {
    paint(code,strings){locale=code;copy=strings;draw();if(dialog.open)labels()},
    open(data){
      base=data.base
      id=data.id
      items=new Map(data.files.map(file=>[file.path,file.contentBase64]))
      example=data.example?items.get('index.html'):undefined
      folders.clear()
      dirty(false)
      enter('')
    },
    payload(){
      const version='web-'+new Date().toISOString().replace(/\D/g,'')
      return {command:'edit',id:version,base,files:[...items].map(([path,contentBase64])=>({path,contentBase64}))}
    },
    saved(){dirty(false)}
  }
}
