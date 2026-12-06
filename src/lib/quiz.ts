import { COMPANIES } from './catalog.ts'
import type { Company } from '../data/types.ts'

export type Question = {
  text: string
  options: string[]
  correct: number
  explanation: string
  getSource: string
  company: string
}

export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle<T>(arr: T[], r: () => number): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildOptions(correct: string, wrong: string[], r: () => number) {
  const options = shuffle([correct, ...wrong.slice(0, 3)], r)
  return { options: options, correct: options.indexOf(correct) }
}

const withFounders = (e: Company) =>
  !e.founders.includes('veja a fonte') && !e.founders.includes('Governo')

export function generateQuestions(seed: number, total = 8): Question[] {
  const r = rng(seed)
  const questions: Question[] = []

  for (const e of shuffle(COMPANIES.filter(withFounders), r).slice(0, 3)) {
    const others = shuffle(
      COMPANIES.filter((x) => x.slug !== e.slug && withFounders(x)),
      r,
    ).map((x) => x.founders)
    questions.push({
      text: `Quem fundou a ${e.name}?`,
      ...buildOptions(e.founders, others, r),
      explanation: `${e.name} foi fundada em ${e.founded}.`,
      getSource: e.sources[0],
      company: e.slug,
    })
  }

  for (const e of shuffle(COMPANIES, r).slice(0, 3)) {
    const years = [
      ...new Set(COMPANIES.filter((x) => x.founded !== e.founded).map((x) => String(x.founded))),
    ]
    questions.push({
      text: `Em que ano a ${e.name} foi fundada?`,
      ...buildOptions(String(e.founded), shuffle(years, r), r),
      explanation: `${e.name}: ${e.founders}, em ${e.city}.`,
      getSource: e.sources[0],
      company: e.slug,
    })
  }

  const garages = COMPANIES.filter((e) => e.originPlace)
  const g = shuffle(garages, r)[0]
  const rest = shuffle(
    COMPANIES.filter((e) => !e.originPlace),
    r,
  ).map((e) => e.name)
  questions.push({
    text: 'Qual destas empresas nasceu num lugar improvisado?',
    ...buildOptions(g.name, rest, r),
    explanation: `${g.name}: ${g.originPlace}.`,
    getSource: g.sources[0],
    company: g.slug,
  })

  const countries = [...new Set(COMPANIES.map((e) => e.country))]
  const p = shuffle(COMPANIES, r)[0]
  questions.push({
    text: `Em que país nasceu a ${p.name}?`,
    ...buildOptions(
      p.country,
      shuffle(
        countries.filter((x) => x !== p.country),
        r,
      ),
      r,
    ),
    explanation: `${p.name} nasceu em ${p.city}.`,
    getSource: p.sources[0],
    company: p.slug,
  })

  return shuffle(questions, r).slice(0, total)
}
