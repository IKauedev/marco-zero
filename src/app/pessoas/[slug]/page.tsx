import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PESSOAS } from '@/lib/dados'
import { empresaPorSlug, pessoaPorSlug } from '@/lib/dados'
import { fonte } from '@/data/fontes'
import { LogoEmpresa } from '@/components/CompanyLogo'
import { ChipsFontes } from '@/components/SourceLinks'

export const dynamicParams = false
export function generateStaticParams() {
  return PESSOAS.map((p) => ({ slug: p.slug }))
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const p = pessoaPorSlug((await params).slug)
  return p ? { title: p.nome, description: `${p.nome}: ${p.papel}.` } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = pessoaPorSlug((await params).slug)
  if (!p) notFound()
  const e = empresaPorSlug(p.empresa)!
  const blocos: [string, string | undefined][] = [
    ['Como ajudou a empresa', p.contribuicao],
    ['Formação', p.formacao],
    ['O começo', p.comeco],
    ['O primeiro tropeço', p.fracasso],
    ['Uma decisão difícil', p.decisao],
  ]
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Início</Link> / <Link href="/pessoas/">Pessoas</Link> / {p.nome}
          </p>
          <p className="tag">{p.papel}</p>
          <h1 className="d">{p.nome}</h1>
          {p.nasc && <p>Nasceu em {p.nasc}.</p>}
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
              <LogoEmpresa e={e} tamanho="sm" /> <span className="y">{e.nome} →</span>
            </Link>
          </p>
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap" style={{ display: 'grid', gap: 18 }}>
          {blocos
            .filter(([, t]) => t)
            .map(([t, txt]) => (
              <div className="box" key={t}>
                <h2 className="d">{t}</h2>
                <p>{txt}</p>
              </div>
            ))}
        </div>
      </section>
      {p.frases?.map((f) => (
        <section className="sec yel" key={f.original}>
          <div className="wrap">
            <p className="tag">Frase, com fonte</p>
            <blockquote className="quote" lang="en" style={{ margin: '14px 0' }}>
              “{f.original}”
              <small>
                Tradução livre: “{f.traducao}” · {f.contexto} ·{' '}
                <a
                  href={fonte(f.fonte).url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'underline' }}
                >
                  {fonte(f.fonte).titulo}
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
          <ChipsFontes ids={p.fontes} />
        </div>
      </section>
    </>
  )
}
