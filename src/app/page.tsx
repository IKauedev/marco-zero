import Link from 'next/link'
import { COMPANIES, yearsToIpo, allMilestones, usedSources } from '@/lib/catalog'
import { PEOPLE } from '@/lib/catalog'
import { COLLECTIONS } from '@/data/collections'
import { CompanyCard } from '@/components/Cards'
import { HorizontalBars } from '@/components/Chart'
import { CountUp } from '@/components/CountUp'
import { DailyStory } from '@/components/DailyStory'
import { CompanyLogo, hasLogo } from '@/components/CompanyLogo'
import { HeroStickers } from '@/components/HeroStickers'

const STICKERS = [
  { slug: 'spacex', name: 'spacex', src: '/logos/spacex.svg' },
  { slug: 'apple', name: 'apple', src: '/logos/apple.svg' },
  { slug: 'nubank', name: 'nubank', src: '/logos/nubank.svg' },
  { slug: 'netflix', name: 'netflix', src: '/logos/netflix.svg' },
  { slug: 'google', name: 'google', src: '/logos/google.svg' },
  { slug: 'tesla', name: 'tesla', src: '/logos/tesla.svg' },
]

export default function Home() {
  const countries = new Set(COMPANIES.map((e) => e.country)).size
  const until = COMPANIES.map((e) => ({ label: e.name, value: yearsToIpo(e) }))
    .filter((x): x is { label: string; value: number } => x.value !== null)
    .sort((a, b) => a.value - b.value)
  const names = COMPANIES.map((e) => e.name).join(' ✦ ') + ' ✦ '
  return (
    <>
      <section className="hero">
        <HeroStickers items={STICKERS} />
        <span className="corner tl" aria-hidden="true" />
        <span className="corner tr" aria-hidden="true" />
        <div className="live">
          <i />
          <strong>{COMPANIES.length}</strong>
          <span className="tag">histórias com fonte</span>
        </div>
        <h1 className="d">
          Todo{' '}
          <em className="swash-wrap">
            gigante
            <svg
              className="swash"
              viewBox="0 0 300 18"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M3 12 C 60 4, 150 3, 297 7" />
            </svg>
          </em>{' '}
          começou pequeno
        </h1>
        <p className="lead">
          A história de {COMPANIES.length} empresas e de quem as construiu: o começo, as crises e as
          viradas, sempre com a fonte ao lado.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link className="pill" href="/empresas/">
            Explorar empresas →
          </Link>
          <Link className="pill ghost" href="/linha-do-tempo/">
            Ver a linha do tempo
          </Link>
        </div>
        <a className="cue" href="#conteudo-inicio" aria-label="Rolar para baixo">
          <span className="cue-mouse">
            <b />
          </span>
          <span className="mono">Role</span>
        </a>
      </section>
      <span id="conteudo-inicio" />
      <div className="marquee" aria-hidden="true">
        <div className="d">{names.repeat(4)}</div>
      </div>

      <section className="sec">
        <div className="wrap">
          <DailyStory />
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sh">
            <h2 className="d">
              Conheça as <em>histórias</em>
            </h2>
            <p>
              Do foguete reutilizável ao cartão roxo. Clique para ler a linha do tempo, o perfil de
              quem liderou e as fontes.
            </p>
          </div>
          <div className="grid">
            {COMPANIES.slice(0, 6).map((e, i) => (
              <CompanyCard key={e.slug} e={e} i={i} />
            ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <Link className="pill ghost" href="/empresas/">
              Ver todas as {COMPANIES.length} empresas →
            </Link>
          </p>
        </div>
      </section>

      <section className="sec yel">
        <div className="wrap">
          <div className="sh">
            <h2 className="d">
              Coleções por <em>tema</em>
            </h2>
            <p>Histórias agrupadas por um traço em comum.</p>
          </div>
          <div className="grid">
            {COLLECTIONS.map((c) => (
              <Link key={c.slug} href={`/colecoes/${c.slug}/`} className="col-card">
                <h3 className="d">{c.name}</h3>
                <p>{c.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sh">
            <h2 className="d">
              Marco Zero <em>em números</em>
            </h2>
            <p>Contagem do que está no site hoje.</p>
          </div>
          <div className="stats">
            <div className="stat">
              <CountUp to={COMPANIES.length} />
              <span>empresas</span>
            </div>
            <div className="stat">
              <CountUp to={allMilestones().length} />
              <span>marcos na linha do tempo</span>
            </div>
            <div className="stat">
              <CountUp to={PEOPLE.length} />
              <span>perfis de fundadores e líderes</span>
            </div>
            <div className="stat">
              <CountUp to={countries} />
              <span>países de origem</span>
            </div>
            <div className="stat">
              <CountUp to={usedSources().length} />
              <span>fontes citadas</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec light">
        <div className="wrap two">
          <div>
            <p className="tag">Gráfico</p>
            <h2 className="d" style={{ fontSize: 'clamp(40px,7vw,96px)', margin: '14px 0 18px' }}>
              Quanto tempo até a <em>bolsa</em>?
            </h2>
            <p style={{ maxWidth: 420, opacity: 0.75 }}>
              Anos entre a fundação e a primeira abertura de capital (ou listagem). Calculado com as
              datas de cada página de empresa. Empresas que não abriram capital, ou sem dado, ficam
              de fora.
            </p>
          </div>
          <figure className="fig" style={{ margin: 0 }}>
            <HorizontalBars items={until} unit="anos" />
            <figcaption>
              Fonte: datas das páginas de cada empresa, com as fontes lá citadas.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sh">
            <h2 className="d">Ferramentas</h2>
            <p>Compare, filtre e teste o que você aprendeu.</p>
          </div>
          <div className="grid">
            {[
              ['/comparador/', 'Comparador', 'Duas empresas lado a lado.'],
              ['/mapa/', 'Mapa-múndi', 'Onde cada empresa nasceu.'],
              ['/quiz/', 'Quiz', 'Quanto você sabe das histórias?'],
              ['/pessoas/', 'Perfis', 'Quem fundou e liderou.'],
            ].map(([href, t, d]) => (
              <Link key={href} href={href} className="card" style={{ minHeight: 200 }}>
                <h3 className="d">{t}</h3>
                <p>{d}</p>
                <div className="more">
                  <span>Abrir</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div
          className="wrap"
          style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}
        >
          {COMPANIES.filter((e) => hasLogo(e.slug)).map((e) => (
            <Link key={e.slug} href={`/empresas/${e.slug}/`} aria-label={e.name}>
              <CompanyLogo e={e} />
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
