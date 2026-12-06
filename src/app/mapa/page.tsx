import type { Metadata } from 'next'
import Link from 'next/link'
import { WorldMapPage } from '@/components/WorldMap'
import { COMPANIES } from '@/lib/catalog'
import { SourceList } from '@/components/SourceLinks'

export const metadata: Metadata = {
  title: 'Mapa-múndi',
  description: 'Onde cada empresa nasceu e quando chegou ao Brasil.',
}

export default function Page() {
  const arrivals = COMPANIES.filter((e) => e.brazil).sort((a, b) => a.brazil!.year - b.brazil!.year)
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="tag">Mapa-múndi</p>
          <h1 className="d">
            Onde tudo <em>começou</em>
          </h1>
          <p>
            Cada marcador é a cidade onde a empresa nasceu. Aproxime até o nível da rua, escolha uma
            empresa na lista e veja o local exato quando a fonte informa.
          </p>
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap" style={{ display: 'grid', gap: 28 }}>
          <WorldMapPage />
          <div className="box">
            <h2 className="d">Chegada ao Brasil</h2>
            <ul className="tl">
              {arrivals.map((e) => (
                <li key={e.slug}>
                  <span className="yr">{e.brazil!.year}</span>
                  <Link href={`/empresas/${e.slug}/`} style={{ fontWeight: 600 }}>
                    {e.name}
                  </Link>
                  <p>{e.brazil!.text}</p>
                  <span className="src">
                    Fonte: <SourceList ids={e.brazil!.sources} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="box">
            <h2 className="d">Origem de cada empresa</h2>
            <p>
              {COMPANIES.map((e, i) => (
                <span key={e.slug}>
                  {i > 0 && ' · '}
                  <Link href={`/empresas/${e.slug}/`}>{e.name}</Link> ({e.city})
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
