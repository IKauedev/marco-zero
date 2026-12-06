import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PEOPLE } from '@/lib/catalog'
import { companyBySlug, personBySlug } from '@/lib/catalog'
import { getSource } from '@/data/sources'
import { PersonPhoto, PhotoCredit } from '@/components/PersonPhoto'
import { CompanyLogo } from '@/components/CompanyLogo'
import { SourceChips } from '@/components/SourceLinks'

export const dynamicParams = false
export function generateStaticParams() {
  return PEOPLE.map((p) => ({ slug: p.slug }))
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const p = personBySlug((await params).slug)
  return p ? { title: p.name, description: `${p.name}: ${p.role}.` } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = personBySlug((await params).slug)
  if (!p) notFound()
  const e = companyBySlug(p.company)!
  const blocks: [string, string | undefined][] = [
    ['Como ajudou a empresa', p.contribution],
    ['Formação', p.education],
    ['O começo', p.beginning],
    ['O primeiro tropeço', p.firstFailure],
    ['Uma decisão difícil', p.hardDecision],
  ]
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Início</Link> / <Link href="/pessoas/">Pessoas</Link> / {p.name}
          </p>
          <div className="person-head">
            <div>
              <PersonPhoto slug={p.slug} name={p.name} size="lg" />
              <PhotoCredit slug={p.slug} />
            </div>
            <div>
              <p className="tag">{p.role}</p>
              <h1 className="d">{p.name}</h1>
              {p.born && <p>Nasceu em {p.born}.</p>}
            </div>
          </div>
          <p style={{ marginTop: 22 }}>
            <Link
              href={`/empresas/${e.slug}/`}
              style={{
                display: 'inline-flex',
                gap: 12,
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              <CompanyLogo e={e} size="sm" /> <span className="y">{e.name} →</span>
            </Link>
          </p>
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap" style={{ display: 'grid', gap: 18 }}>
          {blocks
            .filter(([, t]) => t)
            .map(([t, body]) => (
              <div className="box" key={t}>
                <h2 className="d">{t}</h2>
                <p>{body}</p>
              </div>
            ))}
        </div>
      </section>
      {p.quotes?.map((f) => (
        <section className="sec yel" key={f.original}>
          <div className="wrap">
            <p className="tag">Frase, com fonte</p>
            <blockquote className="quote" lang="en" style={{ margin: '14px 0' }}>
              “{f.original}”
              <small>
                Tradução livre: “{f.translation}” · {f.context} ·{' '}
                <a
                  href={getSource(f.getSource).url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'underline' }}
                >
                  {getSource(f.getSource).title}
                </a>
              </small>
            </blockquote>
          </div>
        </section>
      ))}
      <section className="sec">
        <div className="wrap">
          <h2 className="d" style={{ fontSize: 48, marginBottom: 16 }}>
            Fontes
          </h2>
          <SourceChips ids={p.sources} />
        </div>
      </section>
    </>
  )
}
