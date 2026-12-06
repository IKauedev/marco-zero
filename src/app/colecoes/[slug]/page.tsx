import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { COLECOES } from '@/data/colecoes'
import { colecaoPorSlug, empresasDaColecao } from '@/lib/dados'
import { CardEmpresa } from '@/components/Cards'

export const dynamicParams = false
export function generateStaticParams() {
  return COLECOES.map((c) => ({ slug: c.slug }))
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const c = colecaoPorSlug((await params).slug)
  return c ? { title: c.nome, description: c.descricao } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = colecaoPorSlug((await params).slug)
  if (!c) notFound()
  const lista = empresasDaColecao(c.slug)
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="crumb">
            <Link href="/colecoes/">Coleções</Link> / {c.nome}
          </p>
          <h1 className="d">{c.nome}</h1>
          <p>{c.descricao}</p>
          {c.nota && <p className="note">{c.nota}</p>}
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap grid">
          {lista.map((e) => (
            <CardEmpresa key={e.slug} e={e} />
          ))}
        </div>
      </section>
    </>
  )
}
