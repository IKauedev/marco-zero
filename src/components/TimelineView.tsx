'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { allMilestones, COMPANIES } from '@/lib/catalog'
import { MILESTONE_LABELS, type MilestoneType } from '@/data/types'
import { CompanyLogo } from './CompanyLogo'
import { SourceList } from './SourceLinks'

const ALL_MILESTONES = allMilestones()

export function TimelineView() {
  const [type, setType] = useState<MilestoneType | ''>('')
  const [companyFilter, setCompanyFilter] = useState('')
  const list = useMemo(
    () =>
      ALL_MILESTONES.filter(
        (m) => (!type || m.type === type) && (!companyFilter || m.company.slug === companyFilter),
      ),
    [type, companyFilter],
  )
  const years = [...new Set(list.map((m) => m.year))]
  return (
    <>
      <div className="filters">
        <button className={`chip ${type === '' ? 'on' : ''}`} onClick={() => setType('')}>
          Todos os tipos
        </button>
        {(Object.keys(MILESTONE_LABELS) as MilestoneType[]).map((t) => (
          <button
            key={t}
            className={`chip ${type === t ? 'on' : ''}`}
            aria-pressed={type === t}
            onClick={() => setType(t)}
          >
            {MILESTONE_LABELS[t]}
          </button>
        ))}
        <select
          aria-label="Empresa"
          value={companyFilter}
          onChange={(e) => setCompanyFilter(e.target.value)}
        >
          <option value="">Todas as empresas</option>
          {COMPANIES.map((e) => (
            <option key={e.slug} value={e.slug}>
              {e.name}
            </option>
          ))}
        </select>
      </div>
      <p className="count" aria-live="polite">
        {list.length} marcos entre {years[0]} e {years[years.length - 1]}
      </p>
      {years.map((year) => (
        <div className="ruler" key={year}>
          <div className="yr">{year}</div>
          <div className="evs">
            {list
              .filter((m) => m.year === year)
              .map((m) => (
                <div className="ev" key={m.company.slug + m.text}>
                  <CompanyLogo e={m.company} size="sm" />
                  <div>
                    <Link className="n" href={`/empresas/${m.company.slug}/`}>
                      {m.company.name}
                    </Link>
                    <span className="type">{MILESTONE_LABELS[m.type]}</span>
                    <p>{m.text}</p>
                    <div className="src">
                      Fonte: <SourceList ids={m.sources} />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </>
  )
}
