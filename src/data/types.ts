export type Source = { title: string; url: string }

export type MilestoneType = 'founding' | 'product' | 'ipo' | 'expansion' | 'turning' | 'crisis'

export const MILESTONE_LABELS: Record<MilestoneType, string> = {
  founding: 'Fundação',
  product: 'Produto',
  ipo: 'Abertura de capital',
  expansion: 'Expansão e compras',
  turning: 'Virada',
  crisis: 'Crise',
}

export type Video = { id: string; title: string; channel: string }

export type Milestone = { year: number; text: string; type: MilestoneType; sources: string[] }

export type Failure = { year: number; title: string; text: string; sources: string[] }

// Life story of a CEO, CTO or technical co-founder: who they are, the idea, how it was built, the cost
export type Leader = {
  name: string
  role: string
  person?: string // profile slug, when the person has a page
  life: string
  idea?: string
  building?: string
  sacrifices?: string
  sources: string[]
}

export type Series = {
  label: string
  unit: string
  note?: string
  data: [number, number][]
  sources: string[]
  verified?: string
}

export type FirstInvention = {
  year: number
  title: string
  outcome: 'certo' | 'errado' | 'misto' // worked, did not work, or mixed result
  text: string // what it was and why it worked or not, as the source says
  hit?: { year: number; title: string; text: string } // first one that worked, when it is another
  sources: string[]
}

export type Company = {
  slug: string
  name: string
  short: string
  sector: string
  country: string
  city: string
  coord: [number, number] // latitude, longitude of the home city
  founded: number
  ipo?: number
  ipoNote?: string
  founders: string
  leader: string // who leads or led the company (display text)
  person?: string // profile slug
  originPlace?: string
  summary: string
  intro: string
  milestones: Milestone[]
  lessons: string[]
  caution?: { title: string; text: string; sources: string[] }[]
  failures?: Failure[] // products or decisions that went wrong
  first?: FirstInvention // first invention and whether it worked
  series?: Series
  employees?: { n: number; year: number }
  brazil?: { year: number; text: string; sources: string[] }
  collections: string[]
  sources: string[]
  story: string[]
  videos: Video[]
}

export type CompanyBase = Omit<Company, 'story' | 'videos'>

export type Person = {
  slug: string
  name: string
  company: string
  role: string
  born?: string
  contribution?: string
  education?: string
  beginning?: string
  firstFailure?: string
  hardDecision?: string
  quotes?: { original: string; translation: string; context: string; getSource: string }[]
  sources: string[]
}
