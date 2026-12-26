// Keep in sync with the Rust CLI. Only host names are interpolated into the template.
export function publicHost(input) {
  const host = String(input ?? '').trim().toLowerCase()
  const labels = host.split('.')
  const suffix = labels.at(-1)
  if (host.length > 253 || labels.length < 2 ||
      labels.some(label => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) ||
      !/^(?:[a-z]{2,63}|xn--[a-z0-9-]+)$/.test(suffix) ||
      ['local','localhost','internal','invalid','test','example','onion'].includes(suffix) ||
      ['example.com','example.org','example.net'].includes(labels.slice(-2).join('.'))) {
    throw Error('Use um domínio público completo em ASCII, sem protocolo, porta ou caminho.')
  }
  return host
}

export function caddyfile(input) {
  return publicHost(input) + ' {\n\tencode gzip\n\treverse_proxy 127.0.0.1:8080\n}\n'
}
