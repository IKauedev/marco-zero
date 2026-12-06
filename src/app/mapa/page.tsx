import type { Metadata } from 'next'
import Link from 'next/link'
import { MapaMundi } from '@/components/WorldMap'
import { EMPRESAS } from '@/lib/dados'
import { Fontes } from '@/components/SourceLinks'

export const metadata: Metadata = {
  title: 'Mapa-múndi',
  description: 'Onde cada empresa nasceu e quando chegou ao Brasil.',
}

export default function Page() {
  const chegadas = EMPRESAS.filter((e) => e.brasil).sort((a, b) => a.brasil!.ano - b.brasil!.ano)
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="tag">Mapa-múndi</p>
          <h1 className="d">
            Onde tudo <em>começou</em>
          </h1>
          <p>
            Cada ponto é a cidade de origem. Linhas tracejadas mostram a chegada ao Brasil. Clique
            em um ponto para abrir a empresa.
          </p>
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap" style={{ display: 'grid', gap: 28 }}>
          <MapaMundi />
          <div className="box">
            <h2 className="d">Chegada ao Brasil</h2>
            <ul className="tl">
              {chegadas.map((e) => (
                <li key={e.slug}>
                  <span className="yr">{e.brasil!.ano}</span>
                  <Link href={`/empresas/${e.slug}/`} style={{ fontWeight: 600 }}>
                    {e.nome}
                  </Link>
                  <p>{e.brasil!.texto}</p>
                  <span className="src">
                    Fonte: <Fontes ids={e.brasil!.fontes} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="box">
            <h2 className="d">Origem de cada empresa</h2>
            <p>
              {EMPRESAS.map((e, i) => (
                <span key={e.slug}>
                  {i > 0 && ' · '}
                  <Link href={`/empresas/${e.slug}/`}>{e.nome}</Link> ({e.cidade})
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
