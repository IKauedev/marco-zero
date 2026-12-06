// Downloads free-licensed portraits from Wikimedia Commons into public/photos and writes
// the credits (author, license, file page) to src/data/photo-credits.json.
// Only files on Commons with a free license are used; anything else is skipped.
// Usage: node --experimental-strip-types scripts/fetch-photos.mjs [slug ...]
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { PEOPLE } from '../src/lib/catalog.ts'
import { SOURCES } from '../src/data/sources.ts'

const CREDITS_PATH = 'src/data/photo-credits.json'
const credits = existsSync(CREDITS_PATH) ? JSON.parse(readFileSync(CREDITS_PATH, 'utf8')) : {}
const HEADERS = { 'user-agent': 'marco-zero-photo-fetch/1.0 (educational project)' }
const FREE = /^(CC BY(-SA)? [0-9.]+|CC0|Public domain|PD)/i
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
mkdirSync('public/photos', { recursive: true })
const selected = process.argv.slice(2)

async function getJson(url) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const response = await fetch(url, { headers: HEADERS })
    if (response.status === 429) {
      await sleep(8000)
      continue
    }
    if (!response.ok) return null
    return response.json()
  }
  return null
}

const stripHtml = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()

for (const person of PEOPLE) {
  if (selected.length ? !selected.includes(person.slug) : credits[person.slug]) continue
  const source = person.sources
    .map((id) => SOURCES[id])
    .find((s) => s && /wikipedia\.org\/wiki\//.test(s.url) && s.title.startsWith(person.name))
  if (!source) {
    console.log('no wiki page', person.slug)
    continue
  }
  const [, lang, title] = source.url.match(/https:\/\/(\w+)\.wikipedia\.org\/wiki\/(.+)$/)
  await sleep(1200)
  const summary = await getJson(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${title}`)
  const original = summary?.originalimage?.source
  if (!original || !original.includes('/wikipedia/commons/')) {
    console.log('no commons image', person.slug)
    continue
  }
  const file = decodeURIComponent(original.split('?')[0].split('/').pop())
  await sleep(1200)
  const info = await getJson(
    `https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent('File:' + file)}&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=480&iiextmetadatafilter=LicenseShortName|Artist`,
  )
  const image = info && Object.values(info.query.pages)[0].imageinfo?.[0]
  const license = image?.extmetadata?.LicenseShortName?.value ?? ''
  if (!image || !/^image\/(jpeg|png)$/.test(image.mime) || !FREE.test(license)) {
    console.log('skipped (license or type)', person.slug, license)
    continue
  }
  await sleep(1200)
  const photo = await fetch(image.thumburl, { headers: HEADERS })
  if (!photo.ok) {
    console.log('download failed', person.slug, photo.status)
    continue
  }
  const ext = image.mime === 'image/png' ? 'png' : 'jpg'
  writeFileSync(`public/photos/${person.slug}.${ext}`, Buffer.from(await photo.arrayBuffer()))
  credits[person.slug] = {
    file,
    ext,
    page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`,
    license,
    author: stripHtml(image.extmetadata?.Artist?.value ?? 'Autor não informado'),
  }
  console.log('ok', person.slug, license)
  writeFileSync(CREDITS_PATH, JSON.stringify(credits, null, 2) + '\n')
}
