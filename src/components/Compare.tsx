'use client'
import { useState } from 'react'
import Link from 'next/link'
import { COMPANIES, yearsToIpo, formatNumber } from '@/lib/catalog'
import { CompanyLogo } from './CompanyLogo'

const names = [...COMPANIES].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))

export function Compare() {
  const [a, setA] = useState('amazon')
  const [b, setB] = useState('nubank')
  const A = COMPANIES.find((e) => e.slug === a)!
  const B = COMPANIES.find((e) => e.slug === b)!
  const lines: [string, (e: typeof A) => string][] = [
    ['Fundação', (e) => String(e.founded)],
    [
      'Abertura de capital',
      (e) =>
        e.ipo
          ? `${e.ipo}${e.ipoNote ? ' (' + e.ipoNote.replace(/\.$/, '') + ')' : ''}`
          : 'Não abriu capital, ou sem dado',
    ],
    [
      'Anos até a bolsa',
      (e) => {
        const n = yearsToIpo(e)
        return n === null ? '—' : `${n} anos`
      },
    ],
    ['País de origem', (e) => e.country],
    ['Cidade de origem', (e) => e.city],
    ['Setor', (e) => e.sector],
    ['Fundadores', (e) => e.founders],
    [
      'Funcionários',
      (e) => (e.employees ? `${formatNumber(e.employees.n)} (${e.employees.year})` : '—'),
    ],
    ['Marcos na linha do tempo', (e) => String(e.milestones.length)],
  ]
  const selected = (v: string, set: (s: string) => void, label: string) => (
    <select className="sel" aria-label={label} value={v} onChange={(e) => set(e.target.value)}>
      {names.map((e) => (
        <option key={e.slug} value={e.slug}>
          {e.name}
        </option>
      ))}
    </select>
  )
  return (
    <>
      <div className="pick">
        {selected(a, setA, 'Primeira empresa')}
        {selected(b, setB, 'Segunda empresa')}
      </div>
      <div className="box" style={{ overflowX: 'auto' }}>
        <table className="cmp">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only" style={{ position: 'absolute', left: -9999 }}>
                  Critério
                </span>
              </th>
              {[A, B].map((e) => (
                <th scope="col" key={e.slug}>
                  <Link
                    href={`/empresas/${e.slug}/`}
                    style={{
                      textDecoration: 'none',
                      display: 'flex',
                      gap: 10,
                      alignItems: 'center',
                      color: '#fff',
                    }}
                  >
                    <CompanyLogo e={e} size="sm" /> {e.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lines.map(([name, f]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{f(A)}</td>
                <td>{f(B)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ fontSize: 12, opacity: 0.7, marginTop: 14 }}>
          Número de funcionários: valor arredondado do relatório anual do ano indicado. Veja as
          fontes em cada página de empresa.
        </p>
      </div>
    </>
  )
}
