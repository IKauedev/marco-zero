import Link from 'next/link'
import type { Company } from '@/data/types'
import { CompanyLogo } from './CompanyLogo'

export function CompanyCard({ e, i }: { e: Company; i?: number }) {
  return (
    <Link href={`/empresas/${e.slug}/`} className="card">
      <CompanyLogo e={e} />
      <h3 className="d">{e.name}</h3>
      <div className="who">{e.leader}</div>
      <p>{e.summary}</p>
      <div className="meta">
        <span>{e.sector}</span>
        <span>{e.country}</span>
        <span>desde {e.founded}</span>
      </div>
      <div className="more">
        <span>Ler a história</span>
        <span aria-hidden="true">{i !== undefined ? String(i + 1).padStart(2, '0') : '→'}</span>
      </div>
    </Link>
  )
}
