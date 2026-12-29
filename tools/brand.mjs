import { readFile } from 'node:fs/promises'

// Keep downloads self-contained. Only these two versioned assets can be embedded.
export async function embedBrand(template) {
  for (const name of ['marca', 'simbolo']) {
    const token = '{{' + name + '}}'
    if (template.split(token).length !== 2) throw Error('Expected one ' + token)
    const svg = await readFile(new URL('../branding/oceanohub/' + name + '.svg', import.meta.url))
    template = template.replace(token, 'data:image/svg+xml;base64,' + svg.toString('base64'))
  }
  return template
}
