import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  EMPRESAS,
  anosAteBolsa,
  empresaPorSlug,
  formatarNumero,
  pessoaPorSlug,
  pessoasDaEmpresa,
} from '@/lib/dados'
import { COLECOES } from '@/data/colecoes'
import { TIPOS } from '@/data/types'
import { LogoEmpresa } from '@/components/CompanyLogo'
import { VideoEmbed } from '@/components/VideoEmbed'
import { GraficoSerie } from '@/components/Chart'
import { ChipsFontes, Fontes } from '@/components/SourceLinks'

export const dynamicParams = false
export function generateStaticParams() {
  return EMPRESAS.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const e = empresaPorSlug((await params).slug)
  return e ? { title: e.nome, description: e.resumo } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const e = empresaPorSlug(slug)
  if (!e) notFound()
  const i = EMPRESAS.indexOf(e)
  const ant = EMPRESAS[(i - 1 + EMPRESAS.length) % EMPRESAS.length]
  const prox = EMPRESAS[(i + 1) % EMPRESAS.length]
  const p = e.pessoa ? pessoaPorSlug(e.pessoa) : undefined
  const equipe = pessoasDaEmpresa(e.slug).filter((m) => m.slug !== e.pessoa)
  const anos = anosAteBolsa(e)
  const cols = COLECOES.filter((c) => e.colecoes.includes(c.slug))
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Início</Link> / <Link href="/empresas/">Empresas</Link> / {e.nome}
          </p>
          <div className="co-head">
            <LogoEmpresa e={e} tamanho="lg" />
            <div>
              <p className="tag">
                {e.setor} · {e.pais}
              </p>
              <h1 className="d">{e.nome}</h1>
            </div>
          </div>
          <p>{e.intro}</p>
          <div className="facts">
            <div className="fact">
              <small>Fundação</small>
              <b>{e.fundacao}</b>
            </div>
            <div className="fact">
              <small>Origem</small>
              <b>{e.cidade}</b>
            </div>
            <div className="fact">
              <small>Fundadores</small>
              <b>{e.fundadores}</b>
            </div>
            <div className="fact">
              <small>Liderança</small>
              <b>{e.lider}</b>
            </div>
            {e.bolsa && (
              <div className="fact">
                <small>Abertura de capital</small>
                <b>
                  {e.bolsa}
                  {anos !== null && ` (${anos} anos depois)`}
                </b>
              </div>
            )}
            {e.funcionarios && (
              <div className="fact">
                <small>Funcionários ({e.funcionarios.ano})</small>
                <b>{formatarNumero(e.funcionarios.n)}</b>
              </div>
            )}
            {e.origemLocal && (
              <div className="fact">
                <small>Onde começou</small>
                <b>{e.origemLocal}</b>
              </div>
            )}
          </div>
          {cols.length > 0 && (
            <p style={{ marginTop: 18, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {cols.map((c) => (
                <Link key={c.slug} className="chip on" href={`/colecoes/${c.slug}/`}>
                  {c.nome}
                </Link>
              ))}
            </p>
          )}
        </div>
      </div>

      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap box">
          <h2 className="d">A história da empresa</h2>
          {e.historia.map((t) => (
            <p key={t} style={{ marginTop: 12 }}>
              {t}
            </p>
          ))}
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <div className="box">
            <h2 className="d">Linha do tempo</h2>
            <ul className="tl">
              {e.marcos.map((m) => (
                <li key={m.ano + m.texto}>
                  <span className="yr">{m.ano}</span>
                  <span className="type">{TIPOS[m.tipo]}</span>
                  <p>{m.texto}</p>
                  <span className="src">
                    Fonte: <Fontes ids={m.fontes} />
                  </span>
                </li>
              ))}
            </ul>
            {e.brasil && (
              <p style={{ marginTop: 10 }}>
                <strong className="y">No Brasil, {e.brasil.ano}:</strong> {e.brasil.texto}{' '}
                <span style={{ fontSize: 12, opacity: 0.7 }}>
                  Fonte: <Fontes ids={e.brasil.fontes} />
                </span>
              </p>
            )}
          </div>
          <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
            {p && (
              <div className="box">
                <h2 className="d">Quem liderou</h2>
                <p>
                  <strong>{p.nome}</strong>, {p.papel}.{p.nasc ? ` Nasceu em ${p.nasc}.` : ''}
                </p>
                <p style={{ marginTop: 16 }}>
                  <Link className="pill" href={`/pessoas/${p.slug}/`}>
                    Ver o perfil completo →
                  </Link>
                </p>
              </div>
            )}
            {equipe.length > 0 && (
              <div className="box">
                <h2 className="d">Quem ajudou a construir</h2>
                <ul style={{ display: 'grid', gap: 10, listStyle: 'none', padding: 0 }}>
                  {equipe.map((m) => (
                    <li key={m.slug}>
                      <Link href={`/pessoas/${m.slug}/`}>
                        <strong>{m.nome}</strong>
                      </Link>
                      , {m.papel}. {m.contribuicao}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="box">
              <h2 className="d">O que dá para aprender</h2>
              <div className="lessons">
                {e.licoes.map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2 className="d">Vídeos relacionados</h2>
          <div className="grid">
            {e.videos.map((v) => (
              <VideoEmbed key={v.id} video={v} />
            ))}
          </div>
          <p className="note">
            Vídeos de terceiros, hospedados no YouTube; só carregam depois do clique.
          </p>
        </div>
      </section>

      {e.serie && (
        <section className="sec light">
          <div className="wrap">
            <GraficoSerie titulo="Em números" serie={e.serie} />
          </div>
        </section>
      )}

      {e.atencao && (
        <section className="sec">
          <div className="wrap" style={{ display: 'grid', gap: 18 }}>
            {e.atencao.map((a) => (
              <div className="box warn" key={a.titulo}>
                <h2 className="d">Ponto de atenção: {a.titulo}</h2>
                <p>{a.texto}</p>
                <p style={{ fontSize: 13, marginTop: 10, opacity: 0.8 }}>
                  Fonte: <Fontes ids={a.fontes} />
                </p>
              </div>
            ))}
            <p className="note">
              Acusação, investigação ou processo não é condenação. Resumimos a situação conforme a
              fonte; acompanhe o andamento nos órgãos citados.
            </p>
          </div>
        </section>
      )}

      <section className="sec yel">
        <div className="wrap">
          <h2 className="d" style={{ fontSize: 'clamp(40px,6vw,80px)', marginBottom: 20 }}>
            Fontes de <em>pesquisa</em>
          </h2>
          <ChipsFontes ids={[...e.fontes, ...(e.serie?.fontes ?? [])]} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap pn">
          <Link className="pill ghost" href={`/empresas/${ant.slug}/`}>
            ← {ant.nome}
          </Link>
          <Link className="pill" href={`/empresas/${prox.slug}/`}>
            {prox.nome} →
          </Link>
        </div>
      </section>
    </>
  )
}
