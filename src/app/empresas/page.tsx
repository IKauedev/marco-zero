import type { Metadata } from 'next'
import { Explorer } from '@/components/Explorer'

export const metadata: Metadata = {
  title: 'Empresas',
  description: 'Todas as empresas do Marco Zero, com filtros por setor, país e década.',
}

export default function Page() {
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="tag">Empresas</p>
          <h1 className="d">
            Todas as <em>histórias</em>
          </h1>
          <p>Filtre por nome, setor, país ou década de fundação.</p>
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <Explorer />
        </div>
      </section>
    </>
  )
}
