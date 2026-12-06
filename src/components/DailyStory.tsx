'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { COMPANIES } from '@/lib/catalog'
import { CompanyLogo } from './CompanyLogo'

export function DailyStory() {
  const [i, setI] = useState<number | null>(null)
  useEffect(() => {
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000)
    setI(day % COMPANIES.length)
  }, [])
  const e = COMPANIES[i ?? 0]
  const m = e.milestones[(i ?? 0) % e.milestones.length]
  return (
    <div className="box daily" style={{ minHeight: 190 }}>
      <CompanyLogo e={e} size="lg" />
      <div>
        <p className="tag">Hoje · história do dia</p>
        <h3 className="d" style={{ color: '#fff', margin: '10px 0' }}>
          {i === null ? 'Carregando…' : e.name}
        </h3>
        <p>
          <strong className="y">{m.year}:</strong> {m.text}
        </p>
        <p style={{ marginTop: 14 }}>
          <Link className="pill" href={`/empresas/${e.slug}/`}>
            Ler a história completa →
          </Link>
        </p>
      </div>
    </div>
  )
}
