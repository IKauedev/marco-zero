'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { EMPRESAS } from '@/lib/dados'
import { LogoEmpresa } from './CompanyLogo'

export function DailyStory() {
  const [i, setI] = useState<number | null>(null)
  useEffect(() => {
    const dia = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000)
    setI(dia % EMPRESAS.length)
  }, [])
  const e = EMPRESAS[i ?? 0]
  const m = e.marcos[(i ?? 0) % e.marcos.length]
  return (
    <div className="box daily" style={{ minHeight: 190 }}>
      <LogoEmpresa e={e} tamanho="lg" />
      <div>
        <p className="tag">Hoje · história do dia</p>
        <h3 className="d" style={{ color: '#fff', margin: '10px 0' }}>
          {i === null ? 'Carregando…' : e.nome}
        </h3>
        <p>
          <strong className="y">{m.ano}:</strong> {m.texto}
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
