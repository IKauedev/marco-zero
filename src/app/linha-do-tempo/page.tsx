import type { Metadata } from 'next'
import { TimelineView } from '@/components/TimelineView'

export const metadata: Metadata = {
  title: 'Linha do tempo',
  description: 'Todos os marcos de todas as empresas numa régua única, de 1942 a hoje.',
}

export default function Page() {
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="tag">Linha do tempo</p>
          <h1 className="d">
            Tudo ao <em>mesmo tempo</em>
          </h1>
          <p>
            Veja o que acontecia em cada ano em todas as empresas. Filtre por tipo de marco ou por
            empresa.
          </p>
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <TimelineView />
        </div>
      </section>
    </>
  )
}
