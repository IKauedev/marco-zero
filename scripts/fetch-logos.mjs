// Baixa logos do Wikimedia Commons para public/logos e grava os créditos em src/data/logos-creditos.json.
// Uso: node scripts/fetch-logos.mjs [slug ...]   (sem argumentos, baixa os que faltam)
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const ALVOS = JSON.parse(readFileSync(new URL('./logos-alvos.json', import.meta.url), 'utf8'))
const CRED = 'src/data/logos-creditos.json'
const creditos = existsSync(CRED) ? JSON.parse(readFileSync(CRED, 'utf8')) : {}
const UA = { 'user-agent': 'marco-zero-logo-fetch/1.0 (projeto educativo)' }
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
mkdirSync('public/logos', { recursive: true })
const escolhidos = process.argv.slice(2)

async function info(arquivo) {
  const u = `https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent('File:' + arquivo)}&prop=imageinfo&iiprop=url|mime|extmetadata&iiextmetadatafilter=LicenseShortName|Artist|Credit`
  const r = await fetch(u, { headers: UA })
  const t = await r.text()
  if (t.startsWith('You are')) throw new Error('limite de requisições')
  const p = Object.values(JSON.parse(t).query.pages)[0]
  return p.imageinfo?.[0] ? { url: p.imageinfo[0].url, mime: p.imageinfo[0].mime, licenca: p.imageinfo[0].extmetadata?.LicenseShortName?.value ?? '' } : null
}

for (const [slug, candidatos] of Object.entries(ALVOS)) {
  if (escolhidos.length ? !escolhidos.includes(slug) : creditos[slug]) continue
  let ok = false
  for (const arq of candidatos) {
    try {
      await espera(2500)
      const i = await info(arq)
      if (!i || i.mime !== 'image/svg+xml') continue
      await espera(1500)
      const r = await fetch(i.url, { headers: UA })
      if (!r.ok) continue
      writeFileSync(`public/logos/${slug}.svg`, Buffer.from(await r.arrayBuffer()))
      creditos[slug] = { arquivo: arq, pagina: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(arq.replace(/ /g, '_'))}`, licenca: i.licenca }
      console.log('ok', slug, arq, i.licenca)
      ok = true
      break
    } catch (e) { console.log('erro', slug, arq, e.message); await espera(8000) }
  }
  if (!ok) console.log('SEM LOGO', slug)
  writeFileSync(CRED, JSON.stringify(creditos, null, 2) + '\n')
}
