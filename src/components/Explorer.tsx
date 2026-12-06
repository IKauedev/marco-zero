'use client'
import { useMemo, useState } from 'react'
import { EMPRESAS, decada, filtrarEmpresas } from '@/lib/dados'
import { CardEmpresa } from './Cards'

const SETORES = [...new Set(EMPRESAS.map((e) => e.setor))].sort((a, b) =>
  a.localeCompare(b, 'pt-BR'),
)
const PAISES = [...new Set(EMPRESAS.map((e) => e.pais))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
const DECADAS = [...new Set(EMPRESAS.map((e) => decada(e.fundacao)))].sort()

export function Explorer() {
  const [q, setQ] = useState('')
  const [setor, setSetor] = useState('')
  const [pais, setPais] = useState('')
  const [dec, setDec] = useState('')
  const lista = useMemo(
    () => filtrarEmpresas(EMPRESAS, { q, setor, pais, decada: dec }),
    [q, setor, pais, dec],
  )
  const limpo = !q && !setor && !pais && !dec
  return (
    <>
      <div className="filters" role="search">
        <input
          type="search"
          aria-label="Filtrar por nome, setor ou fundador"
          placeholder="Filtrar por nome, setor ou fundador"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select aria-label="Setor" value={setor} onChange={(e) => setSetor(e.target.value)}>
          <option value="">Todos os setores</option>
          {SETORES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select aria-label="País" value={pais} onChange={(e) => setPais(e.target.value)}>
          <option value="">Todos os países</option>
          {PAISES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select
          aria-label="Década de fundação"
          value={dec}
          onChange={(e) => setDec(e.target.value)}
        >
          <option value="">Qualquer década</option>
          {DECADAS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        {!limpo && (
          <button
            className="chip on"
            onClick={() => {
              setQ('')
              setSetor('')
              setPais('')
              setDec('')
            }}
          >
            Limpar filtros
          </button>
        )}
      </div>
      <p className="count" aria-live="polite">
        {lista.length} de {EMPRESAS.length} empresas
      </p>
      <div className="grid">
        {lista.map((e) => (
          <CardEmpresa key={e.slug} e={e} />
        ))}
      </div>
      {lista.length === 0 && <p>Nenhuma empresa com esses filtros.</p>}
    </>
  )
}
