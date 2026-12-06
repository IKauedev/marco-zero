// Checks that the links in src/data/sources.ts respond. Usage: node scripts/check-links.mjs
import { readFileSync } from 'node:fs'

const source = readFileSync('src/data/sources.ts', 'utf8')
const wiki = [...source.matchAll(/\bw(p?)\('[^']*',\s*'([^']+)'\)/g)].map(
  (m) => `https://${m[1] ? 'pt' : 'en'}.wikipedia.org/wiki/${m[2]}`,
)
const others = [...source.matchAll(/url: '(https:[^']+)'/g)]
  .map((m) => m[1])
  .filter((url) => !url.includes('wikipedia.org/wiki/${'))

for (const url of [...new Set([...wiki, ...others])]) {
  let status = 0
  for (let attempt = 0; attempt < 3 && (status === 0 || status === 429); attempt++) {
    try {
      status = (
        await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'link-check/1.0' } })
      ).status
    } catch {
      status = -1
      break
    }
    if (status === 429) await new Promise((resolve) => setTimeout(resolve, 4000))
  }
  console.log(status, url)
}
