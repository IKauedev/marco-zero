import type { Metadata } from 'next'
import Link from 'next/link'
import { PEOPLE } from '@/lib/catalog'
import { companyBySlug } from '@/lib/catalog'
import { PersonPhoto } from '@/components/PersonPhoto'
import { CompanyLogo } from '@/components/CompanyLogo'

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
          {PEOPLE.map((p) => {
            const e = companyBySlug(p.company)!
            return (
              <Link
                key={p.slug}
                href={`/pessoas/${p.slug}/`}
                className="card"
                style={{ minHeight: 260 }}
              >
                <div className="person-row">
                  <PersonPhoto slug={p.slug} name={p.name} size="md" />
                  <CompanyLogo e={e} size="sm" />
                </div>
                <h3 className="d" style={{ fontSize: 34 }}>
                  {p.name}
                </h3>
                <div className="who">{p.role}</div>
                <p>{p.born ? `Nasceu em ${p.born}.` : p.contribution}</p>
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
