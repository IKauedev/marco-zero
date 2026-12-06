import type { Metadata } from 'next'
import Link from 'next/link'
import { PESSOAS } from '@/lib/dados'
import { empresaPorSlug } from '@/lib/dados'
import { LogoEmpresa } from '@/components/CompanyLogo'

export const metadata: Metadata = {
  title: 'Pessoas',
  description:
    'Perfis de fundadores e líderes: formação, começo, fracassos e decisões difíceis, com fontes.',
}

export default function Page() {
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="tag">Pessoas</p>
          <h1 className="d">
            Quem <em>construiu</em>
          </h1>
          <p>Perfis de fundadores e líderes. Só fatos verificáveis, com fonte.</p>
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap grid">
          {PESSOAS.map((p) => {
            const e = empresaPorSlug(p.empresa)!
            return (
              <Link
                key={p.slug}
                href={`/pessoas/${p.slug}/`}
                className="card"
                style={{ minHeight: 260 }}
              >
                <LogoEmpresa e={e} tamanho="sm" />
                <h3 className="d" style={{ fontSize: 34 }}>
                  {p.nome}
                </h3>
                <div className="who">{p.papel}</div>
                <p>{p.nasc ? `Nasceu em ${p.nasc}.` : p.contribuicao}</p>
                <div className="more">
                  <span>Ver perfil</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}
