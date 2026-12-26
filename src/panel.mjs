import { direction } from './language.mjs'
import pkg from '../package.json' with {type:'json'}

const paths={
  lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 15v2',
  copy:'M9 9h12v12H9z M15 6V3H3v12h3',
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  stack:'m2 7 10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  cpu:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
  disk:'M3 14h18v6H3z M3 14l3-10h12l3 10 M6 17h1m3 0h1',
  ram:'M2 6h20v11H2z M6 10v3m4-3v3m4-3v3m4-3v3M6 17v2m4-2v2m4-2v2m4-2v2',
  book:'M5 3h14v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2 M3 17h16 M8 7h7m-7 4h4',
  out:'M14 3h7v7m0-7L10 14 M10 5H4v15h15v-6',
  plus:'M12 4v16M4 12h16',refresh:'M3 11a9 9 0 1 1 2 7 M3 4v7h7',
  globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M3 12h18 M12 3q-8 9 0 18 8-9 0-18',
  trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`

const escape=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export function render(list,code,copy){
  for(const r of list) if(!/^[A-Za-z0-9_-]+$/.test(r.releaseId)) throw Error()
  const t=k=>`<span data-t="${k}">${escape(copy[k])}</span>`
  const label=k=>`data-label="${k}" aria-label="${escape(copy[k])}"`
  const open=`<a href="http://127.0.0.1:8080" target="_blank" rel="noreferrer">${t('open')} ${icon('out')}</a>`
  const live=list.find(r=>r.status==='active')
  const rows=list.map(r=>{
    const active=r===live,id=r.releaseId,stamp=new Date(r.createdAt).toISOString()
    const controls=`<button data-action="activate" data-id="${id}">${t('activate')}</button>
      <button data-label="remove" aria-label="${escape(copy.remove)} ${id}" data-action="remove" data-id="${id}">${icon('trash')}</button>`
    return `<tr><td><strong dir="ltr">${id}</strong></td><td><span class="pill ${active?'green':''}">${active?'● ':''}${t(active?'active':'saved')}</span></td>
      <td><time datetime="${stamp}">${stamp.slice(0,16).replace('T',' ')}</time></td><td><span class="file-label">${t('files')} · </span><bdi data-count="${Number(r.totalFiles)}">${Number(r.totalFiles)}</bdi></td>
      <td>${active?open:controls}</td></tr>`
  }).join('')
  function step(title,description){
    return `<li><strong>${t(title)}</strong><p>${t(description)}</p></li>`
  }
  const links=[['#resumo','grid','overview'],['#versoes','stack','releases'],['#servidor','cpu','server'],
    ['#dominio','lock','domain'],['/planner','globe','planner'],['#guia','book','guide']]
  return `<!doctype html><html lang="${code}" dir="${direction(code)}"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escape(copy.overview)} · OceanoHub</title><link rel="stylesheet" href="/ui.css"><script type="module" src="/ui.js"></script></head>
  <body><template id="dictionary">${escape(JSON.stringify(copy))}</template>
  <aside><div class="identity"><div class="logo" dir="ltr"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M3 16Q9 4 20 12T37 9M3 24Q9 12 20 20T37 17M3 32Q9 20 20 28T37 25"/></svg>OceanoHub</div>
  <small dir="ltr">COMMUNITY · ${pkg.version}</small></div>
  <nav>${links.map(([href,pic,k])=>`<a href="${href}">${icon(pic)}${t(k)}</a>`).join('')}</nav>
  <div class="preferences"><label for="lang">${icon('globe')} ${t('language')}<bdi id="chosen"></bdi></label>
  <select id="lang" aria-label="${escape(copy.language)}"><option value="auto">${escape(copy.auto)}</option></select>
  <p id="language-error" role="alert"></p></div>
  <footer><a href="https://oceanohub.com/" dir="ltr" target="_blank" rel="noreferrer">oceanohub.com ${icon('out')}</a></footer></aside>
  <main><div id="resumo"><header><div><small>${t('hosting')}</small><h1>${t('overview')}</h1></div>
  <button class="primary" data-action="upload">${icon('plus')}${t('new')}</button></header>
  <section class="hero"><div class="symbol">${icon('globe')}</div><div><small>${t('live')}</small>
  <h2>${live?'<bdi dir="ltr">'+live.releaseId+'</bdi>':t('empty')}</h2>${live?open:t('guidePublish')}</div>
  <div class="waves"></div></section>
  <section id="servidor"><div class="heading"><h2>${t('resources')}</h2><span id="fresh">${t('loading')}</span></div>
  <div class="cards">${[['cpu','cpu'],['ram','memory'],['disk','disk']].map(([k,v])=>`<article id="${k}"><div>${icon(k)}${t(v)}</div><strong>—</strong><progress max="100" value="0" ${label(v)}></progress><span class="caption">${t('waiting')}</span></article>`).join('')}</div>
  <p id="machine"></p></section>
  <section id="versoes"><div class="heading"><h2>${t('releases')} <span class="pill" dir="ltr"><bdi data-count="${list.length}">${list.length}</bdi> / <bdi data-count="24">24</bdi></span></h2>
  <button id="reload">${icon('refresh')}${t('reload')}</button></div>
  <div class="table"><table><thead><tr><th>${t('version')}</th><th>${t('status')}</th><th>${t('published')} · UTC</th><th>${t('files')}</th><th>${t('actions')}</th></tr></thead>
  <tbody>${rows||'<tr><td colspan="5">'+t('empty')+'</td></tr>'}</tbody></table></div></section>
  <details id="guia"><summary>${t('guide')}</summary><p>${t('guidePublish')} ${t('fileLimit')}</p>
  <p>${t('guideUndo')}</p>
  <p>${t('demo')} · <code>.oceano-demo/admin.key</code><br>
  ${t('installed')} · <code>sudo cat /var/lib/oceanohub/admin.key</code><br>
  ${t('development')} · <code>node hub.mjs key</code></p>
  <p><a id="install-guide" target="_blank" rel="noreferrer">${t('installGuide')} ${icon('out')}</a> · <a href="https://oceanohub.com/" target="_blank" rel="noreferrer" dir="ltr">OceanoHub ${icon('out')}</a></p></details></div>
  <div id="dominio" hidden>
    <header><div><small>${t('hosting')}</small><h1>${t('domain')}</h1></div>
      <a href="#resumo">${t('back')}</a></header>
    <section class="hero"><div class="symbol">${icon('lock')}</div><div>
      <h2>${t('safe')}</h2><p>${t('proxy')}</p></div><div class="waves"></div></section>
    <div class="modes" role="group" ${label('environment')}>
      <button id="choose-local" aria-pressed="true">${t('local')}</button>
      <button id="choose-public" aria-pressed="false">${t('own')}</button>
    </div>
    <section class="setup">
      <div id="steps-local">
        <h2>${t('local')}</h2><ol>${step('prepare','localInfo')}${step('copyCommand','terminalInfo')}${step('validate','testInfo')}</ol>
      </div>
      <div id="steps-public" hidden>
        <h2>${t('own')}</h2>
        <label>${t('host')}<input id="host" dir="ltr" autocomplete="off" autocapitalize="none" placeholder="www.meusite.com.br" maxlength="253" aria-describedby="host-error"></label>
        <p id="host-error" role="alert"></p>
        <ol>${step('dns','dnsInfo')}${step('configure','configInfo')}${step('validate','verifyInfo')}</ol>
      </div>
      <div class="preview">
        <div class="heading"><strong id="caption"></strong><button id="copy">${icon('copy')}${t('copy')}</button></div>
        <pre id="snippet"></pre><p id="copy-info" role="status"></p><p id="scope"></p>
      </div>
    </section>
  </div>
  </main>
  <dialog aria-labelledby="title" aria-describedby="hint"><form novalidate><h2 id="title"></h2><p id="hint"></p>
  <div id="upload"><label>${t('version')}<input id="version" dir="ltr" maxlength="64" placeholder="site-v2"></label>
  <label class="folder">${icon('plus')} ${t('folder')}<input id="folder" type="file" webkitdirectory multiple></label><output></output></div>
  <label>${t('key')}<input id="key" type="password" dir="ltr" autocomplete="off" required></label>
  <p id="error" role="alert"></p><div class="buttons"><button type="button" id="cancel">${t('cancel')}</button><button class="primary" id="confirm">${t('confirm')}</button></div>
  </form></dialog></body></html>`
}
