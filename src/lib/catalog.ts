import { GLOBAL } from '../data/companies-global.ts'
import { BRAZILIAN } from '../data/companies-brazil.ts'
import { PEOPLE as PROFILES } from '../data/people.ts'
import { TEAM } from '../data/people-team.ts'
import { EXTRAS } from '../data/extras.ts'
import { LEADERS } from '../data/leaders.ts'
import { FIRSTS } from '../data/firsts.ts'
import { COLLECTIONS } from '../data/collections.ts'
import { SOURCES } from '../data/sources.ts'
import type { Company, Leader, Milestone, Person } from '../data/types.ts'

export const PEOPLE: Person[] = [...PROFILES, ...TEAM]

export const COMPANIES: Company[] = [...GLOBAL, ...BRAZILIAN].map((e) => {
  const x = EXTRAS[e.slug]
  if (!x) throw new Error(`Missing story and videos for ${e.slug}`)
  return {
    ...e,
    first: FIRSTS[e.slug],
    story: x.story,
    videos: x.videos,
    sources: [...e.sources, ...(x.sources ?? [])],
  }
})

export const leadersOf = (slug: string): Leader[] => LEADERS[slug] ?? []
export const companyBySlug = (slug: string) => COMPANIES.find((e) => e.slug === slug)
export const personBySlug = (slug: string) => PEOPLE.find((p) => p.slug === slug)
export const peopleOfCompany = (slug: string): Person[] => PEOPLE.filter((p) => p.company === slug)
export const collectionBySlug = (slug: string) => COLLECTIONS.find((c) => c.slug === slug)
export const companiesOfCollection = (slug: string) =>
  COMPANIES.filter((e) => e.collections.includes(slug))
export const peopleOfCollection = (slug: string): Person[] =>
  (collectionBySlug(slug)?.people ?? []).flatMap((s) => personBySlug(s) ?? [])

export const decade = (year: number) => `${Math.floor(year / 10) * 10}s`

export function yearsToIpo(e: Company): number | null {
  return e.ipo ? e.ipo - e.founded : null
}

export type MilestoneWithCompany = Milestone & { company: Company }

export function allMilestones(): MilestoneWithCompany[] {
  return COMPANIES.flatMap((e) => e.milestones.map((m) => ({ ...m, company: e }))).sort(
    (a, b) => a.year - b.year || a.company.name.localeCompare(b.company.name, 'pt-BR'),
  )
}

export function usedSources(): string[] {
  const ids = new Set<string>()
  for (const e of COMPANIES) {
    e.sources.forEach((f) => ids.add(f))
    e.milestones.forEach((m) => m.sources.forEach((f) => ids.add(f)))
    e.caution?.forEach((a) => a.sources.forEach((f) => ids.add(f)))
    e.failures?.forEach((a) => a.sources.forEach((f) => ids.add(f)))
    e.first?.sources.forEach((f) => ids.add(f))
    e.series?.sources.forEach((f) => ids.add(f))
    e.brazil?.sources.forEach((f) => ids.add(f))
  }
  for (const l of Object.values(LEADERS).flat()) l.sources.forEach((f) => ids.add(f))
  for (const p of PEOPLE) {
    p.sources.forEach((f) => ids.add(f))
    p.quotes?.forEach((f) => ids.add(f.getSource))
  }
  return [...ids].filter((id) => id in SOURCES)
}

export function normalizeText(s: string): string {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}

export type SearchResult = {
  type: 'company' | 'person'
  title: string
  sub: string
  href: string
}

export function search(query: string, limit = 8): SearchResult[] {
  const q = normalizeText(query)
  if (!q) return []
  const out: SearchResult[] = []
  for (const e of COMPANIES) {
    const haystack = normalizeText(`${e.name} ${e.sector} ${e.country} ${e.founders} ${e.leader}`)
    if (haystack.includes(q))
      out.push({
        type: 'company',
        title: e.name,
        sub: `${e.sector} · ${e.country}`,
        href: `/empresas/${e.slug}/`,
      })
  }
  for (const p of PEOPLE) {
    if (normalizeText(`${p.name} ${p.role}`).includes(q))
      out.push({ type: 'person', title: p.name, sub: p.role, href: `/pessoas/${p.slug}/` })
  }
  return out.slice(0, limit)
}

export function filterCompanies(
  list: Company[],
  f: { q?: string; sector?: string; country?: string; decade?: string },
): Company[] {
  const q = normalizeText(f.q ?? '')
  return list.filter(
    (e) =>
      (!q || normalizeText(`${e.name} ${e.sector} ${e.founders}`).includes(q)) &&
      (!f.sector || e.sector === f.sector) &&
      (!f.country || e.country === f.country) &&
      (!f.decade || decade(e.founded) === f.decade),
  )
}

export function formatNumber(n: number): string {
  return n.toLocaleString('pt-BR')
}
