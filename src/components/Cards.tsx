import Link from 'next/link'
import type { Empresa } from '@/data/types'
import { LogoEmpresa } from './CompanyLogo'

export function CardEmpresa({ e, i }: { e: Empresa; i?: number }) {
  return (
    <Link href={`/empresas/${e.slug}/`} className="card">
      <LogoEmpresa e={e} />
      <h3 className="d">{e.nome}</h3>
      <div className="who">{e.lider}</div>
      <p>{e.resumo}</p>
      <div className="meta">
        <span>{e.setor}</span>
        <span>{e.pais}</span>
        <span>desde {e.fundacao}</span>
      </div>
      <div className="more">
        <span>Ler a história</span>
        <span aria-hidden="true">{i !== undefined ? String(i + 1).padStart(2, '0') : '→'}</span>
      </div>
    </Link>
  )
}
