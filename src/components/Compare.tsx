'use client'
import { useState } from 'react'
import Link from 'next/link'
import { EMPRESAS, anosAteBolsa, formatarNumero } from '@/lib/dados'
import { LogoEmpresa } from './CompanyLogo'

const nomes = [...EMPRESAS].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))

export function Compare() {
  const [a, setA] = useState('amazon')
  const [b, setB] = useState('nubank')
  const A = EMPRESAS.find((e) => e.slug === a)!
  const B = EMPRESAS.find((e) => e.slug === b)!
  const linhas: [string, (e: typeof A) => string][] = [
    ['Fundação', (e) => String(e.fundacao)],
    [
      'Abertura de capital',
      (e) =>
        e.bolsa
          ? `${e.bolsa}${e.bolsaNota ? ' (' + e.bolsaNota.replace(/\.$/, '') + ')' : ''}`
          : 'Não abriu capital, ou sem dado',
    ],
    [
      'Anos até a bolsa',
      (e) => {
        const n = anosAteBolsa(e)
        return n === null ? '—' : `${n} anos`
      },
    ],
    ['País de origem', (e) => e.pais],
    ['Cidade de origem', (e) => e.cidade],
    ['Setor', (e) => e.setor],
    ['Fundadores', (e) => e.fundadores],
    [
      'Funcionários',
      (e) => (e.funcionarios ? `${formatarNumero(e.funcionarios.n)} (${e.funcionarios.ano})` : '—'),
    ],
    ['Marcos na linha do tempo', (e) => String(e.marcos.length)],
  ]
  const sel = (v: string, set: (s: string) => void, rotulo: string) => (
    <select className="sel" aria-label={rotulo} value={v} onChange={(e) => set(e.target.value)}>
      {nomes.map((e) => (
        <option key={e.slug} value={e.slug}>
          {e.nome}
        </option>
      ))}
    </select>
  )
  return (
    <>
      <div className="pick">
        {sel(a, setA, 'Primeira empresa')}
        {sel(b, setB, 'Segunda empresa')}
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
                    <LogoEmpresa e={e} tamanho="sm" /> {e.nome}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {linhas.map(([nome, f]) => (
              <tr key={nome}>
                <th scope="row">{nome}</th>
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
