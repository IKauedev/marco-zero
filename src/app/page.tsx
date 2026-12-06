import Link from 'next/link'
import { EMPRESAS, anosAteBolsa, todosMarcos, fontesUsadas } from '@/lib/dados'
import { PESSOAS } from '@/data/pessoas'
import { COLECOES } from '@/data/colecoes'
import { CardEmpresa } from '@/components/Cards'
import { BarrasH } from '@/components/Chart'
import { CountUp } from '@/components/CountUp'
import { DailyStory } from '@/components/DailyStory'
import { LogoEmpresa, temLogo } from '@/components/CompanyLogo'

export default function Home() {
  const paises = new Set(EMPRESAS.map((e) => e.pais)).size
  const ate = EMPRESAS.map((e) => ({ rotulo: e.nome, valor: anosAteBolsa(e) }))
    .filter((x): x is { rotulo: string; valor: number } => x.valor !== null)
    .sort((a, b) => a.valor - b.valor)
  const nomes = EMPRESAS.map((e) => e.nome).join(' ✦ ') + ' ✦ '
  return (
    <>
      <section className="hero">
        <div className="live">
          <i />
          <strong>{EMPRESAS.length}</strong>
          <span className="tag">histórias com fonte</span>
        </div>
        <h1 className="d">
          Todo <em>gigante</em> começou pequeno
        </h1>
        <p className="lead">
          A história de {EMPRESAS.length} empresas e de quem as construiu: o começo, as crises e as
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
      </section>
      <div className="marquee" aria-hidden="true">
        <div className="d">{nomes.repeat(4)}</div>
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
            {EMPRESAS.slice(0, 6).map((e, i) => (
              <CardEmpresa key={e.slug} e={e} i={i} />
            ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <Link className="pill ghost" href="/empresas/">
              Ver todas as {EMPRESAS.length} empresas →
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
            {COLECOES.map((c) => (
              <Link key={c.slug} href={`/colecoes/${c.slug}/`} className="col-card">
                <h3 className="d">{c.nome}</h3>
                <p>{c.descricao}</p>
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
              <CountUp to={EMPRESAS.length} />
              <span>empresas</span>
            </div>
            <div className="stat">
              <CountUp to={todosMarcos().length} />
              <span>marcos na linha do tempo</span>
            </div>
            <div className="stat">
              <CountUp to={PESSOAS.length} />
              <span>perfis de fundadores e líderes</span>
            </div>
            <div className="stat">
              <CountUp to={paises} />
              <span>países de origem</span>
            </div>
            <div className="stat">
              <CountUp to={fontesUsadas().length} />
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
            <BarrasH itens={ate} unidade="anos" />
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
          {EMPRESAS.filter((e) => temLogo(e.slug)).map((e) => (
            <Link key={e.slug} href={`/empresas/${e.slug}/`} aria-label={e.nome}>
              <LogoEmpresa e={e} />
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
