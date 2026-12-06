// Confere se os links de src/data/fontes.ts respondem. Uso: node scripts/check-links.mjs
import { readFileSync } from 'node:fs'
const src = readFileSync('src/data/fontes.ts', 'utf8')
const wiki = [...src.matchAll(/\bw(p?)\('[^']*',\s*'([^']+)'\)/g)].map((m) => `https://${m[1] ? 'pt' : 'en'}.wikipedia.org/wiki/${m[2]}`)
const outros = [...src.matchAll(/url: '(https:[^']+)'/g)].map((m) => m[1]).filter((u) => !u.includes('wikipedia.org/wiki/${'))
for (const u of [...new Set([...wiki, ...outros])]) {
  let s = 0
  for (let t = 0; t < 3 && (s === 0 || s === 429); t++) {
    try { s = (await fetch(u, { redirect: 'follow', headers: { 'user-agent': 'link-check/1.0' } })).status } catch { s = -1; break }
    if (s === 429) await new Promise((r) => setTimeout(r, 4000))
  }
  console.log(s, u)
}
