'use client'
import { useMemo, useState } from 'react'
import { COMPANIES, decade, filterCompanies } from '@/lib/catalog'
import { CompanyCard } from './Cards'

const SECTORS = [...new Set(COMPANIES.map((e) => e.sector))].sort((a, b) =>
  a.localeCompare(b, 'pt-BR'),
)
const COUNTRIES = [...new Set(COMPANIES.map((e) => e.country))].sort((a, b) =>
  a.localeCompare(b, 'pt-BR'),
)
const DECADES = [...new Set(COMPANIES.map((e) => decade(e.founded)))].sort()

export function Explorer() {
  const [q, setQuery] = useState('')
  const [sector, setSector] = useState('')
  const [country, setCountry] = useState('')
  const [decadeLabel, setDecadeLabel] = useState('')
  const list = useMemo(
    () => filterCompanies(COMPANIES, { q, sector: sector, country: country, decade: decadeLabel }),
    [q, sector, country, decadeLabel],
  )
  const clean = !q && !sector && !country && !decadeLabel
  return (
    <>
      <div className="filters" role="search">
        <input
          type="search"
          aria-label="Filtrar por nome, setor ou fundador"
          placeholder="Filtrar por nome, setor ou fundador"
          value={q}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select aria-label="Setor" value={sector} onChange={(e) => setSector(e.target.value)}>
          <option value="">Todos os setores</option>
          {SECTORS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select aria-label="País" value={country} onChange={(e) => setCountry(e.target.value)}>
          <option value="">Todos os países</option>
          {COUNTRIES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select
          aria-label="Década de fundação"
          value={decadeLabel}
          onChange={(e) => setDecadeLabel(e.target.value)}
        >
          <option value="">Qualquer década</option>
          {DECADES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        {!clean && (
          <button
            className="chip on"
            onClick={() => {
              setQuery('')
              setSector('')
              setCountry('')
              setDecadeLabel('')
            }}
          >
            Limpar filtros
          </button>
        )}
      </div>
      <p className="count" aria-live="polite">
        {list.length} de {COMPANIES.length} empresas
      </p>
      <div className="grid">
        {list.map((e) => (
          <CompanyCard key={e.slug} e={e} />
        ))}
      </div>
      {list.length === 0 && <p>Nenhuma empresa com esses filtros.</p>}
    </>
  )
}
