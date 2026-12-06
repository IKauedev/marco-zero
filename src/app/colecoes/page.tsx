import type { Metadata } from 'next'
import Link from 'next/link'
import { COLECOES } from '@/data/colecoes'
import { empresasDaColecao } from '@/lib/dados'

export const metadata: Metadata = {
  title: 'Coleções',
  description:
    'Histórias agrupadas por tema: unicórnios brasileiros, origens improvisadas, saídas forçadas e quase-falências.',
}

export default function Page() {
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="tag">Coleções</p>
          <h1 className="d">
            Por <em>tema</em>
          </h1>
          <p>Histórias que têm algo em comum.</p>
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap grid">
          {COLECOES.map((c) => (
            <Link key={c.slug} href={`/colecoes/${c.slug}/`} className="col-card">
              <h3 className="d">{c.nome}</h3>
              <p>{c.descricao}</p>
              <p>
                <strong>{empresasDaColecao(c.slug).length} histórias →</strong>
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
