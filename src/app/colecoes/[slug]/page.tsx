import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { COLLECTIONS } from '@/data/collections'
import { collectionBySlug, companiesOfCollection, peopleOfCollection } from '@/lib/catalog'
import { CompanyCard } from '@/components/Cards'
import { PersonPhoto } from '@/components/PersonPhoto'

export const dynamicParams = false
export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }))
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const c = collectionBySlug((await params).slug)
  return c ? { title: c.name, description: c.description } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = collectionBySlug((await params).slug)
  if (!c) notFound()
  const list = companiesOfCollection(c.slug)
  const people = peopleOfCollection(c.slug)
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="crumb">
            <Link href="/colecoes/">Coleções</Link> / {c.name}
          </p>
          <h1 className="d">{c.name}</h1>
          <p>{c.description}</p>
          {c.note && <p className="note">{c.note}</p>}
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap grid">
          {list.map((e) => (
            <CompanyCard key={e.slug} e={e} />
          ))}
        </div>
        {people.length > 0 && (
          <div className="wrap">
            <ul className="people-list">
              {people.map((p) => (
                <li key={p.slug} className="person-row">
                  <PersonPhoto slug={p.slug} name={p.name} size="sm" />
                  <span>
                    <Link href={`/pessoas/${p.slug}/`}>
                      <strong>{p.name}</strong>
                    </Link>
                    , {p.role}. {p.born ? `Nasceu em ${p.born}. ` : ''}
                    {p.contribution}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  )
}
