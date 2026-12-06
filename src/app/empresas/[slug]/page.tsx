import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  COMPANIES,
  yearsToIpo,
  companyBySlug,
  formatNumber,
  personBySlug,
  peopleOfCompany,
  leadersOf,
} from '@/lib/catalog'
import { COLLECTIONS } from '@/data/collections'
import { MILESTONE_LABELS } from '@/data/types'
import { PersonPhoto } from '@/components/PersonPhoto'
import { CompanyLogo } from '@/components/CompanyLogo'
import { VideoEmbed } from '@/components/VideoEmbed'
import { SeriesChart } from '@/components/Chart'
import { SourceChips, SourceList } from '@/components/SourceLinks'

export const dynamicParams = false
export function generateStaticParams() {
  return COMPANIES.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const e = companyBySlug((await params).slug)
  return e ? { title: e.name, description: e.summary } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const e = companyBySlug(slug)
  if (!e) notFound()
  const i = COMPANIES.indexOf(e)
  const ant = COMPANIES[(i - 1 + COMPANIES.length) % COMPANIES.length]
  const next = COMPANIES[(i + 1) % COMPANIES.length]
  const p = e.person ? personBySlug(e.person) : undefined
  const team = peopleOfCompany(e.slug).filter((m) => m.slug !== e.person)
  const leaders = leadersOf(e.slug)
  const years = yearsToIpo(e)
  const cols = COLLECTIONS.filter((c) => e.collections.includes(c.slug))
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Início</Link> / <Link href="/empresas/">Empresas</Link> / {e.name}
          </p>
          <div className="co-head">
            <CompanyLogo e={e} size="lg" />
            <div>
              <p className="tag">
                {e.sector} · {e.country}
              </p>
              <h1 className="d">{e.name}</h1>
            </div>
          </div>
          <p>{e.intro}</p>
          <div className="facts">
            <div className="fact">
              <small>Fundação</small>
              <b>{e.founded}</b>
            </div>
            <div className="fact">
              <small>Origem</small>
              <b>{e.city}</b>
            </div>
            <div className="fact">
              <small>Fundadores</small>
              <b>{e.founders}</b>
            </div>
            <div className="fact">
              <small>Liderança</small>
              <b>{e.leader}</b>
            </div>
            {e.ipo && (
              <div className="fact">
                <small>Abertura de capital</small>
                <b>
                  {e.ipo}
                  {years !== null && ` (${years} anos depois)`}
                </b>
              </div>
            )}
            {e.employees && (
              <div className="fact">
                <small>Funcionários ({e.employees.year})</small>
                <b>{formatNumber(e.employees.n)}</b>
              </div>
            )}
            {e.originPlace && (
              <div className="fact">
                <small>Onde começou</small>
                <b>{e.originPlace}</b>
              </div>
            )}
          </div>
          {cols.length > 0 && (
            <p style={{ marginTop: 18, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {cols.map((c) => (
                <Link key={c.slug} className="chip on" href={`/colecoes/${c.slug}/`}>
                  {c.name}
                </Link>
              ))}
            </p>
          )}
        </div>
      </div>

      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap box">
          <h2 className="d">A história da empresa</h2>
          {e.story.map((t) => (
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
              {e.milestones.map((m) => (
                <li key={m.year + m.text}>
                  <span className="yr">{m.year}</span>
                  <span className="type">{MILESTONE_LABELS[m.type]}</span>
                  <p>{m.text}</p>
                  <span className="src">
                    Fonte: <SourceList ids={m.sources} />
                  </span>
                </li>
              ))}
            </ul>
            {e.brazil && (
              <p style={{ marginTop: 10 }}>
                <strong className="y">No Brasil, {e.brazil.year}:</strong> {e.brazil.text}{' '}
                <span style={{ fontSize: 12, opacity: 0.7 }}>
                  Fonte: <SourceList ids={e.brazil.sources} />
                </span>
              </p>
            )}
          </div>
          <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
            {p && (
              <div className="box">
                <h2 className="d">Quem liderou</h2>
                <div className="person-row">
                  <PersonPhoto slug={p.slug} name={p.name} size="md" />
                  <p>
                    <strong>{p.name}</strong>, {p.role}.{p.born ? ` Nasceu em ${p.born}.` : ''}
                  </p>
                </div>
                <p style={{ marginTop: 16 }}>
                  <Link className="pill" href={`/pessoas/${p.slug}/`}>
                    Ver o perfil completo →
                  </Link>
                </p>
              </div>
            )}
            {team.length > 0 && (
              <div className="box">
                <h2 className="d">Quem ajudou a construir</h2>
                <ul style={{ display: 'grid', gap: 10, listStyle: 'none', padding: 0 }}>
                  {team.map((m) => (
                    <li key={m.slug} className="person-row">
                      <PersonPhoto slug={m.slug} name={m.name} size="sm" />
                      <span>
                        <Link href={`/pessoas/${m.slug}/`}>
                          <strong>{m.name}</strong>
                        </Link>
                        , {m.role}. {m.contribution}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="box">
              <h2 className="d">O que dá para aprender</h2>
              <div className="lessons">
                {e.lessons.map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {leaders.length > 0 && (
        <section className="sec light">
          <div className="wrap">
            <h2 className="d">
              Quem liderou: <em>vida, ideia e sacrifícios</em>
            </h2>
            <div className="leaders">
              {leaders.map((l) => (
                <article className="box leader" key={l.name}>
                  <header>
                    <h3 className="d">
                      {l.person ? <Link href={`/pessoas/${l.person}/`}>{l.name}</Link> : l.name}
                    </h3>
                    <p className="tag">{l.role}</p>
                  </header>
                  {(
                    [
                      ['A história de vida', l.life],
                      ['Como veio a ideia', l.idea],
                      ['Como foi construída', l.building],
                      ['Desafios e sacrifícios', l.sacrifices],
                    ] as [string, string | undefined][]
                  ).map(([title, text]) =>
                    text ? (
                      <div key={title}>
                        <h4>{title}</h4>
                        <p>{text}</p>
                      </div>
                    ) : null,
                  )}
                  <p className="leader-src">
                    Fonte: <SourceList ids={l.sources} />
                  </p>
                </article>
              ))}
            </div>
            <p className="note">
              Cada trecho vem da fonte citada. Quando a fonte não cobre uma etapa, ela fica de fora
              em vez de ser preenchida com suposição.
            </p>
          </div>
        </section>
      )}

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

      {e.series && (
        <section className="sec light">
          <div className="wrap">
            <SeriesChart title="Em números" series={e.series} />
          </div>
        </section>
      )}

      {e.first && (
        <section className="sec">
          <div className="wrap" style={{ display: 'grid', gap: 18 }}>
            <h2 className="d">
              A primeira <em>invenção</em>
            </h2>
            <div className="firsts">
              <div className={`box first ${e.first.outcome}`}>
                <p className="tag">
                  {e.first.outcome === 'certo'
                    ? 'Deu certo'
                    : e.first.outcome === 'errado'
                      ? 'Não deu certo'
                      : 'Resultado misto'}
                </p>
                <h3 className="d">
                  {e.first.title} <em>({e.first.year})</em>
                </h3>
                <p>{e.first.text}</p>
              </div>
              {e.first.hit && (
                <div className="box first certo">
                  <p className="tag">A primeira que deu certo</p>
                  <h3 className="d">
                    {e.first.hit.title} <em>({e.first.hit.year})</em>
                  </h3>
                  <p>{e.first.hit.text}</p>
                </div>
              )}
            </div>
            <p style={{ fontSize: 13, opacity: 0.8 }}>
              Fonte: <SourceList ids={e.first.sources} />
            </p>
          </div>
        </section>
      )}

      {e.failures && (
        <section className="sec">
          <div className="wrap" style={{ display: 'grid', gap: 18 }}>
            <h2 className="d">O que deu errado</h2>
            {e.failures.map((x) => (
              <div className="box" key={x.title}>
                <h3 className="d">
                  {x.title} <em>({x.year})</em>
                </h3>
                <p>{x.text}</p>
                <p style={{ fontSize: 13, marginTop: 10, opacity: 0.8 }}>
                  Fonte: <SourceList ids={x.sources} />
                </p>
              </div>
            ))}
            <p className="note">
              Um produto que não deu certo não define a empresa; aqui ele aparece com o contexto da
              fonte.
            </p>
          </div>
        </section>
      )}

      {e.caution && (
        <section className="sec">
          <div className="wrap" style={{ display: 'grid', gap: 18 }}>
            {e.caution.map((a) => (
              <div className="box warn" key={a.title}>
                <h2 className="d">Ponto de atenção: {a.title}</h2>
                <p>{a.text}</p>
                <p style={{ fontSize: 13, marginTop: 10, opacity: 0.8 }}>
                  Fonte: <SourceList ids={a.sources} />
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
          <SourceChips
            ids={[
              ...e.sources,
              ...(e.series?.sources ?? []),
              ...(e.failures ?? []).flatMap((x) => x.sources),
              ...(e.first?.sources ?? []),
            ]}
          />
        </div>
      </section>

      <section className="sec">
        <div className="wrap pn">
          <Link className="pill ghost" href={`/empresas/${ant.slug}/`}>
            ← {ant.name}
          </Link>
          <Link className="pill" href={`/empresas/${next.slug}/`}>
            {next.name} →
          </Link>
        </div>
      </section>
    </>
  )
}
