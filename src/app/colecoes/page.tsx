import type { Metadata } from 'next'
import Link from 'next/link'
import { COLLECTIONS } from '@/data/collections'
import { companiesOfCollection, peopleOfCollection } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Coleções',
  description:
    'Histórias agrupadas por tema: unicórnios brasileiros, origens improvisadas, fracassos, empresas centenárias, fundadores imigrantes e mulheres que lideraram.',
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
          {COLLECTIONS.map((c) => (
            <Link key={c.slug} href={`/colecoes/${c.slug}/`} className="col-card">
              <h3 className="d">{c.name}</h3>
              <p>{c.description}</p>
              <p>
                <strong>
                  {companiesOfCollection(c.slug).length + peopleOfCollection(c.slug).length}{' '}
                  histórias →
                </strong>
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
