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
export function render(list){
  for(const r of list) if(!/^[A-Za-z0-9_-]+$/.test(r.releaseId)) throw Error()
  const live=list.find(r=>r.status==='active')
  const rows=list.map(r=>{
    const active=r===live,id=r.releaseId
    return `<tr><td><strong>${id}</strong></td><td><span class="pill ${active?'green':''}">${active?'● Ativa':'Guardada'}</span></td>
    <td>${new Date(r.createdAt).toISOString().slice(0,16).replace('T',' ')}</td><td>${Number(r.totalFiles)}</td>
    <td>${active?'<a href="http://127.0.0.1:8080" target="_blank" rel="noreferrer">Abrir site '+icon('out')+'</a>':
    '<button data-action="activate" data-id="'+id+'">Ativar</button> <button aria-label="Excluir '+id+'" data-action="remove" data-id="'+id+'">'+icon('trash')+'</button>'}</td></tr>`
  }).join('')
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>OceanoHub · Community</title><link rel="stylesheet" href="/ui.css"><script type="module" src="/ui.js"></script></head>
  <body><aside><div class="logo"><svg viewBox="0 0 40 40"><path d="M3 16Q9 4 20 12T37 9M3 24Q9 12 20 20T37 17M3 32Q9 20 20 28T37 25"/></svg>OceanoHub</div>
  <small>COMMUNITY · ${pkg.version}</small>
  <nav aria-label="Seções"><a href="#resumo">${icon('grid')}Visão geral</a><a href="#versoes">${icon('stack')}Publicações</a><a href="#servidor">${icon('cpu')}Servidor</a><a href="#dominio">${icon('lock')}Domínio e HTTPS</a><a href="#guia">${icon('book')}Guia rápido</a></nav>
  <footer>Instalação própria<br>1 servidor · 1 site</footer></aside>
  <main><div id="resumo"><header><div><small>MEU ESPAÇO / SITE LOCAL</small><h1>Visão geral</h1></div>
  <button class="primary" data-action="upload">${icon('plus')}Nova publicação</button></header>
  <section class="hero"><div class="symbol">${icon('globe')}</div><div><small>VERSÃO EM PRODUÇÃO</small><h2>${live?.releaseId??'Nenhuma publicação'}</h2>
  ${live?'<a href="http://127.0.0.1:8080" target="_blank" rel="noreferrer">Abrir site '+icon('out')+'</a>':'Escolha uma pasta com index.html.'}</div>
  <div class="waves"></div></section>
  <section id="servidor"><div class="heading"><h2>Recursos do servidor</h2><span id="fresh" role="status">Consultando…</span></div>
  <div class="cards">${[['cpu','Processador'],['ram','Memória RAM'],['disk','Disco']].map(([k,v])=>`<article id="${k}"><div>${icon(k)}${v}</div><strong>—</strong><progress max="100" value="0" aria-label="${v}"></progress><span>Coletando dados</span></article>`).join('')}</div>
  <p id="machine"></p></section>
  <section id="versoes"><div class="heading"><h2>Publicações <span class="pill">${list.length} / 24</span></h2><button id="reload">${icon('refresh')}Atualizar</button></div>
  <div class="table"><table><thead><tr><th>Versão</th><th>Estado</th><th>Publicação · UTC</th><th>Arquivos</th><th>Ações</th></tr></thead><tbody>${rows||'<tr><td colspan="5">Nenhuma versão. Publique a pasta example para começar.</td></tr>'}</tbody></table></div></section>
  <details id="guia"><summary>Guia rápido</summary><p>Selecione a pasta pública do site, confira os arquivos e informe a chave de administração. Use apenas conteúdo que possa ficar público. Limite de 1.000 arquivos e 8 MiB.</p>
  <p>Para recuperar uma versão, clique em Ativar. A versão anterior continua guardada. Para liberar espaço, exclua somente versões que não precisará recuperar.</p>
  <p>Na demonstração, abra <code>.oceano-demo/admin.key</code>. No servidor instalado, use <code>sudo cat /var/lib/oceanohub/admin.key</code>. Em desenvolvimento, gere a chave uma vez com <code>node hub.mjs key</code>.</p></details></div>
  <div id="dominio" hidden>
    <header><div><small>MEU ESPAÇO / CONFIGURAÇÃO</small><h1>Domínio e HTTPS</h1></div>
      <a href="#resumo">Voltar ao painel</a></header>
    <section class="hero"><div class="symbol">${icon('lock')}</div><div><small>ACESSO AO SITE</small>
      <h2>Uma entrada segura para o seu site</h2>
      <p>O Caddy encaminha visitas ao site na porta 8080.<br>O painel fica privado na porta 3420.</p></div><div class="waves"></div></section>
    <div class="modes" role="group" aria-label="Ambiente">
      <button id="choose-local" aria-pressed="true">Teste local</button>
      <button id="choose-public" aria-pressed="false">Domínio próprio</button>
    </div>
    <section class="setup">
      <div id="steps-local">
        <h2>Teste no seu computador</h2>
        <ol>
          <li><strong>Prepare o ambiente</strong><p>Use Python 3 e Caddy 2. Mantenha o painel em execução e um site publicado.</p></li>
          <li><strong>Copie o comando</strong><p>Na pasta do projeto, use outro terminal. No Windows, troque python3 por py se necessário.</p></li>
          <li><strong>Confira o resultado</strong><p>O teste verifica o certificado, o redirecionamento e o conteúdo. As portas temporárias são fechadas ao terminar.</p></li>
        </ol>
      </div>
      <div id="steps-public" hidden>
        <h2>Prepare seu endereço</h2>
        <label>Domínio do site<input id="host" autocomplete="off" autocapitalize="none" placeholder="www.seusite.com.br" maxlength="253" aria-describedby="host-error"></label>
        <p id="host-error" role="alert"></p>
        <ol>
          <li><strong>Aponte o DNS</strong><p>Configure o registro A para o IPv4 público da VM. Confira o custo antes de reservar um IP.</p></li>
          <li><strong>Configure o Caddy</strong><p>Libere apenas 80 e 443 para o site. Adicione o bloco ao Caddyfile sem apagar outros domínios.</p></li>
          <li><strong>Valide antes de recarregar</strong><p>Confira o guia de nuvem em docs/NUVEM.md. O painel gera apenas o texto da configuração.</p></li>
        </ol>
      </div>
      <div class="preview">
        <div class="heading"><strong id="caption">Terminal</strong><button id="copy">${icon('copy')}Copiar</button></div>
        <pre id="snippet"></pre>
        <p id="copy-info" role="status"></p>
        <p id="scope">O teste usa localhost. Nenhuma alteração de DNS ou de confiança do sistema.</p>
      </div>
    </section>
  </div>
  </main>
  <dialog aria-labelledby="title" aria-describedby="hint"><form><h2 id="title"></h2><p id="hint"></p>
  <div id="upload"><label>Nome da versão<input id="version" maxlength="64" pattern="[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,63}" placeholder="Ex. site-v2"></label>
  <label>Pasta pública<input id="folder" type="file" webkitdirectory multiple></label><output></output></div>
  <label>Chave de administração<input id="key" type="password" autocomplete="off" required></label>
  <p id="error" role="alert"></p><div class="buttons"><button type="button" id="cancel">Cancelar</button><button class="primary" id="confirm">Confirmar</button></div>
  </form></dialog></body></html>`
}
