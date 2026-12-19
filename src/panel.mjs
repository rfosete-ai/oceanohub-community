export function render(rows,count){
  return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>OceanoHub · Publicações</title><style>
  *{box-sizing:border-box}body{margin:0;background:#f3f7f8;color:#123347;font:16px system-ui}
  header{background:#082e42;color:white;padding:26px 6vw;font-weight:700;font-size:21px}
  i{color:#70e5ca;font-style:normal}main{max-width:960px;margin:6vh auto;padding:0 5vw}
  h1{letter-spacing:-.04em;font-size:clamp(30px,5vw,46px);margin:12px 0}
  small{color:#55707a;letter-spacing:.09em;font-weight:700}section{display:flex;gap:1em;flex-wrap:wrap;margin:28px 0}
  article,div{background:white;border:1px solid #d7e3e7;border-radius:14px;overflow:auto}
  article{flex:1;min-width:130px;padding:20px}strong{display:block;font-size:26px;margin-top:6px}
  table{border-collapse:collapse;width:100%;white-space:nowrap;text-align:left}td,th{padding:16px;border-bottom:1px solid #e8eff1}
  th{font-size:13px;color:#587380}b{color:#00785d}p{line-height:1.7}code{overflow-wrap:anywhere}
  </style><header><i>≋</i> OceanoHub <i>· Community</i></header><main>
  <small>01 / SERVIDOR LOCAL</small><h1>Publicações</h1>
  <section><article>Versões<strong>${count} / 24</strong></article><article>Memória do processo<strong>${Math.round(process.memoryUsage().rss/1048576)} MiB</strong></article><article>Arquitetura<strong>${process.arch}</strong></article></section>
  <div><table><thead><tr><th>Versão</th><th>Publicação · UTC</th><th>Arquivos</th><th>Estado</th></tr></thead><tbody>${rows||'<tr><td colspan="4">Publique a primeira versão pelo terminal.</td></tr>'}</tbody></table></div>
  <p>Para restaurar uma versão, execute <code>node hub.mjs activate ID</code> no servidor. Atualize esta página para consultar o resultado.</p></main></html>`
}
