import type { Metadata } from 'next'
import { SOURCES } from '@/data/sources'
import { COMPANIES, PEOPLE, usedSources } from '@/lib/catalog'
import { photoOf } from '@/components/PersonPhoto'
import credits from '@/data/logo-credits.json'

export const metadata: Metadata = {
  title: 'Fontes e método',
  description: 'Como o Marco Zero pesquisa, cita fontes e corrige erros.',
}

export default function Page() {
  const ids = usedSources().sort((a, b) =>
    SOURCES[a].title.localeCompare(SOURCES[b].title, 'pt-BR'),
  )
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="tag">Confiança</p>
          <h1 className="d">
            Fontes e <em>método</em>
          </h1>
          <p>Cada marco, número e frase aponta para uma fonte.</p>
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap two">
          <div className="box">
            <h2 className="d">Como pesquisamos</h2>
            <p>
              Os textos resumem fontes públicas. Para datas e fatos gerais usamos a Wikipédia, que
              por sua vez cita documentos primários. Para números de receita, clientes e entregas,
              apontamos o site de relações com investidores da empresa.
            </p>
            <p style={{ marginTop: 12 }}>
              Valores dos gráficos são arredondados e foram digitados a partir dos relatórios; antes
              de citar, confira no documento original.
            </p>
            <p style={{ marginTop: 12 }}>
              Mantemos o mesmo critério para todas as empresas e pessoas: fato verificável, sem
              adjetivo e sem recomendação de investimento. Investigação ou processo não é
              condenação; mostramos a situação conforme a fonte.
            </p>
            <p style={{ marginTop: 12 }}>
              Achou um erro? Aponte a fonte correta e corrigimos a página.
            </p>
          </div>
          <div className="box">
            <h2 className="d">{ids.length} fontes citadas</h2>
            <ol style={{ marginLeft: 20, fontSize: 14 }}>
              {ids.map((id) => (
                <li key={id} style={{ marginBottom: 6 }}>
                  <a href={SOURCES[id].url} target="_blank" rel="noopener noreferrer">
                    {SOURCES[id].title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="sec yel">
        <div className="wrap">
          <h2 className="d" style={{ fontSize: 'clamp(40px,6vw,80px)', marginBottom: 12 }}>
            Créditos dos <em>logos</em>
          </h2>
          <p style={{ maxWidth: 720, marginBottom: 20 }}>
            Os logos são marcas registradas dos respectivos donos e aparecem só para identificar a
            empresa. A maioria vem do Wikimedia Commons; o da Vale vem do site oficial da empresa.
          </p>
          <ul style={{ columns: '2 320px', fontSize: 14, listStylePosition: 'inside' }}>
            {COMPANIES.map((e) => {
              const c = (
                credits as Record<string, { page: string; license: string; author?: string }>
              )[e.slug]
              return c ? (
                <li key={e.slug}>
                  {e.name}:{' '}
                  <a
                    href={c.page}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'underline' }}
                  >
                    arquivo de origem
                  </a>{' '}
                  ({c.license}
                  {c.author ? `, ${c.author}` : ''})
                </li>
              ) : null
            })}
          </ul>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="d" style={{ fontSize: 'clamp(40px,6vw,80px)', marginBottom: 12 }}>
            Créditos das <em>fotos</em>
          </h2>
          <p style={{ maxWidth: 720, marginBottom: 20 }}>
            Só usamos retratos com licença livre do Wikimedia Commons, com autor e link do arquivo.
            Quem não tem foto livre aparece com as iniciais.
          </p>
          <ul style={{ columns: '2 320px', fontSize: 14, listStylePosition: 'inside' }}>
            {PEOPLE.filter((p) => photoOf(p.slug)).map((p) => {
              const c = photoOf(p.slug)!
              return (
                <li key={p.slug}>
                  {p.name}: {c.author},{' '}
                  <a href={c.page} target="_blank" rel="noopener noreferrer" className="y">
                    {c.license}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
