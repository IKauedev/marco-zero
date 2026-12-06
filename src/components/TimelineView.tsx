'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { todosMarcos, EMPRESAS } from '@/lib/dados'
import { TIPOS, type TipoMarco } from '@/data/types'
import { LogoEmpresa } from './CompanyLogo'
import { Fontes } from './SourceLinks'

const TODOS = todosMarcos()

export function TimelineView() {
  const [tipo, setTipo] = useState<TipoMarco | ''>('')
  const [emp, setEmp] = useState('')
  const lista = useMemo(
    () => TODOS.filter((m) => (!tipo || m.tipo === tipo) && (!emp || m.empresa.slug === emp)),
    [tipo, emp],
  )
  const anos = [...new Set(lista.map((m) => m.ano))]
  return (
    <>
      <div className="filters">
        <button className={`chip ${tipo === '' ? 'on' : ''}`} onClick={() => setTipo('')}>
          Todos os tipos
        </button>
        {(Object.keys(TIPOS) as TipoMarco[]).map((t) => (
          <button
            key={t}
            className={`chip ${tipo === t ? 'on' : ''}`}
            aria-pressed={tipo === t}
            onClick={() => setTipo(t)}
          >
            {TIPOS[t]}
          </button>
        ))}
        <select aria-label="Empresa" value={emp} onChange={(e) => setEmp(e.target.value)}>
          <option value="">Todas as empresas</option>
          {EMPRESAS.map((e) => (
            <option key={e.slug} value={e.slug}>
              {e.nome}
            </option>
          ))}
        </select>
      </div>
      <p className="count" aria-live="polite">
        {lista.length} marcos entre {anos[0]} e {anos[anos.length - 1]}
      </p>
      {anos.map((ano) => (
        <div className="ruler" key={ano}>
          <div className="yr">{ano}</div>
          <div className="evs">
            {lista
              .filter((m) => m.ano === ano)
              .map((m) => (
                <div className="ev" key={m.empresa.slug + m.texto}>
                  <LogoEmpresa e={m.empresa} tamanho="sm" />
                  <div>
                    <Link className="n" href={`/empresas/${m.empresa.slug}/`}>
                      {m.empresa.nome}
                    </Link>
                    <span className="type">{TIPOS[m.tipo]}</span>
                    <p>{m.texto}</p>
                    <div className="src">
                      Fonte: <Fontes ids={m.fontes} />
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
