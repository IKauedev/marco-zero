// Downloads logos from Wikimedia Commons into public/logos and writes the credits to src/data/logo-credits.json.
// Usage: node scripts/fetch-logos.mjs [slug ...]   (with no arguments, downloads the missing ones)
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const TARGETS = JSON.parse(readFileSync(new URL('./logo-targets.json', import.meta.url), 'utf8'))
const CREDITS_PATH = 'src/data/logo-credits.json'
const credits = existsSync(CREDITS_PATH) ? JSON.parse(readFileSync(CREDITS_PATH, 'utf8')) : {}
const HEADERS = { 'user-agent': 'marco-zero-logo-fetch/1.0 (educational project)' }
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
mkdirSync('public/logos', { recursive: true })
const selected = process.argv.slice(2)

async function fileInfo(file) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent('File:' + file)}&prop=imageinfo&iiprop=url|mime|extmetadata&iiextmetadatafilter=LicenseShortName|Artist|Credit`
  const response = await fetch(url, { headers: HEADERS })
  const body = await response.text()
  if (body.startsWith('You are')) throw new Error('rate limited')
  const page = Object.values(JSON.parse(body).query.pages)[0]
  const info = page.imageinfo?.[0]
  if (!info) return null
  return {
    url: info.url,
    mime: info.mime,
    license: info.extmetadata?.LicenseShortName?.value ?? '',
    author: (info.extmetadata?.Artist?.value ?? '').replace(/<[^>]*>/g, '').trim(),
  }
}

for (const [slug, candidates] of Object.entries(TARGETS)) {
  if (selected.length ? !selected.includes(slug) : credits[slug]) continue
  let found = false
  for (const file of candidates) {
    try {
      await sleep(2500)
      const info = await fileInfo(file)
      if (!info || info.mime !== 'image/svg+xml') continue
      await sleep(1500)
      const response = await fetch(info.url, { headers: HEADERS })
      if (!response.ok) continue
      writeFileSync(`public/logos/${slug}.svg`, Buffer.from(await response.arrayBuffer()))
      credits[slug] = {
        file,
        page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`,
        license: info.license,
        // CC BY and CC BY-SA require naming the author; public-domain files may have none
        ...(info.license.startsWith('CC BY') && info.author ? { author: info.author } : {}),
      }
      console.log('ok', slug, file, info.license)
      found = true
      break
    } catch (error) {
      console.log('error', slug, file, error.message)
      await sleep(8000)
    }
  }
  if (!found) console.log('NO LOGO', slug)
  writeFileSync(CREDITS_PATH, JSON.stringify(credits, null, 2) + '\n')
}
