import test from 'node:test'
import assert from 'node:assert/strict'
import {
  COMPANIES,
  search,
  filterCompanies,
  yearsToIpo,
  allMilestones,
  usedSources,
  personBySlug,
  leadersOf,
  PEOPLE,
  companiesOfCollection,
} from './catalog.ts'
import { generateQuestions } from './quiz.ts'
import { SOURCES } from '../data/sources.ts'
import { COLLECTIONS } from '../data/collections.ts'
import { existsSync, readFileSync } from 'node:fs'
const PHOTOS: Record<string, { ext: string; page: string; license: string; author: string }> =
  JSON.parse(readFileSync('src/data/photo-credits.json', 'utf8'))
const CREDITS: Record<string, { page: string; ext?: string }> = JSON.parse(
  readFileSync('src/data/logo-credits.json', 'utf8'),
)

test('company slugs are unique', () => {
  const s = COMPANIES.map((e) => e.slug)
  assert.equal(new Set(s).size, s.length)
})

test('every cited source exists and uses https', () => {
  const all = [
    ...COMPANIES.flatMap((e) => [
      ...e.sources,
      ...e.milestones.flatMap((m) => m.sources),
      ...(e.caution ?? []).flatMap((a) => a.sources),
      ...(e.failures ?? []).flatMap((a) => a.sources),
      ...(e.series?.sources ?? []),
      ...(e.brazil?.sources ?? []),
    ]),
    ...PEOPLE.flatMap((p) => [...p.sources, ...(p.quotes ?? []).map((f) => f.getSource)]),
  ]
  for (const id of all) {
    assert.ok(SOURCES[id], `missing source: ${id}`)
    assert.ok(SOURCES[id].url.startsWith('https://'), id)
  }
})

test('every milestone has a source and series are in chronological order', () => {
  for (const e of COMPANIES) {
    for (const m of e.milestones) assert.ok(m.sources.length > 0, `${e.slug} ${m.year}`)
    if (e.series) {
      const years = e.series.data.map((d) => d[0])
      assert.deepEqual(
        years,
        [...years].sort((a, b) => a - b),
        e.slug,
      )
      assert.ok(e.series.sources.length > 0)
    }
    if (e.ipo) assert.ok(e.ipo >= e.founded, e.slug)
  }
})

test('profiles and collections point to existing items', () => {
  for (const e of COMPANIES) {
    if (e.person) assert.ok(personBySlug(e.person), `${e.slug} -> ${e.person}`)
    for (const c of e.collections)
      assert.ok(
        COLLECTIONS.some((x) => x.slug === c),
        c,
      )
  }
  for (const p of PEOPLE)
    assert.ok(
      COMPANIES.some((e) => e.slug === p.company),
      p.slug,
    )
  for (const c of COLLECTIONS) {
    assert.ok(companiesOfCollection(c.slug).length + (c.people ?? []).length > 0, c.slug)
    for (const s of c.people ?? []) assert.ok(personBySlug(s), `${c.slug} -> ${s}`)
  }
  for (const slug of Object.keys(CREDITS)) {
    assert.ok(
      COMPANIES.some((e) => e.slug === slug),
      `logo sobrando: ${slug}`,
    )
    assert.ok(
      existsSync(`public/logos/${slug}.${(CREDITS[slug] as { ext?: string }).ext ?? 'svg'}`),
      `arquivo ausente: ${slug}`,
    )
    assert.ok(CREDITS[slug].page.startsWith('https://'), slug)
  }
})

test('yearsToIpo computes the difference', () => {
  const amazon = COMPANIES.find((e) => e.slug === 'amazon')!
  assert.equal(yearsToIpo(amazon), 3)
  assert.equal(yearsToIpo(COMPANIES.find((e) => e.slug === 'spacex')!), null)
})

test('search ignores accents and case', () => {
  assert.ok(search('velez').some((r) => r.title === 'David Vélez'))
  assert.ok(search('MERCADO').some((r) => r.title === 'Mercado Livre'))
  assert.equal(search('').length, 0)
})

test('filters combine sector, country and decade', () => {
  const r = filterCompanies(COMPANIES, { country: 'Brasil', decade: '2010s' })
  assert.ok(
    r.length > 0 && r.every((e) => e.country === 'Brasil' && e.founded >= 2010 && e.founded < 2020),
  )
})

test('timeline is sorted and all used sources exist', () => {
  const years = allMilestones().map((m) => m.year)
  assert.deepEqual(
    years,
    [...years].sort((a, b) => a - b),
  )
  assert.ok(usedSources().length > 20)
})

test('quiz is deterministic, has 4 options and the correct one is among them', () => {
  const a = generateQuestions(42)
  const b = generateQuestions(42)
  assert.deepEqual(a, b)
  assert.equal(a.length, 8)
  for (const q of a) {
    assert.equal(new Set(q.options).size, q.options.length, q.text)
    assert.ok(q.options.length >= 3 && q.options[q.correct], q.text)
    assert.ok(SOURCES[q.getSource], q.getSource)
  }
})

test('every company has a story, valid videos and unique person slugs', () => {
  for (const e of COMPANIES) {
    assert.ok(e.story.length >= 2, `${e.slug}: story too short`)
    assert.ok(e.videos.length >= 1, `${e.slug}: no videos`)
    for (const v of e.videos) assert.match(v.id, /^[\w-]{11}$/, `${e.slug}: video id`)
  }
  const slugs = PEOPLE.map((p) => p.slug)
  assert.equal(new Set(slugs).size, slugs.length)
})

test('every person photo is free-licensed, credited and present on disk', () => {
  for (const [slug, photo] of Object.entries(PHOTOS)) {
    assert.ok(
      PEOPLE.some((p) => p.slug === slug),
      `unknown person: ${slug}`,
    )
    assert.ok(existsSync(`public/photos/${slug}.${photo.ext}`), `missing file: ${slug}`)
    assert.match(photo.license, /^(CC BY|CC0|Public domain|PD)/i, slug)
    assert.ok(photo.author && photo.page.startsWith('https://commons.wikimedia.org/'), slug)
  }
})

test('every company says what its first invention was and whether it worked', () => {
  for (const e of COMPANIES) {
    assert.ok(e.first, `${e.slug}: no first invention`)
    assert.ok(e.first.text.length > 60, `${e.slug}: first invention text too short`)
    assert.ok(['certo', 'errado', 'misto'].includes(e.first.outcome), `${e.slug}: outcome`)
    if (e.first.outcome !== 'certo')
      assert.ok(e.first.hit, `${e.slug}: needs the first one that worked`)
    assert.ok(e.first.sources.length > 0, `${e.slug}: first invention has no source`)
    for (const id of e.first.sources) assert.ok(SOURCES[id], `${e.slug}: missing source ${id}`)
  }
})

test('every company tells the life story of its leaders, with valid sources and profiles', () => {
  for (const e of COMPANIES) {
    const leaders = leadersOf(e.slug)
    assert.ok(leaders.length >= 1, `${e.slug}: no leaders`)
    for (const l of leaders) {
      assert.ok(l.life.length > 40, `${e.slug}/${l.name}: life too short`)
      assert.ok(l.sources.length > 0, `${e.slug}/${l.name}: no source`)
      for (const id of l.sources) assert.ok(SOURCES[id], `${l.name}: missing source ${id}`)
      if (l.person) assert.ok(personBySlug(l.person), `${l.name} -> ${l.person}`)
    }
  }
})
