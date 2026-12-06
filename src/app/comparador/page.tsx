import type { Metadata } from 'next'
import { Compare } from '@/components/Compare'

export const metadata: Metadata = {
  title: 'Comparador',
  description:
    'Compare duas empresas lado a lado: fundação, bolsa, setor, fundadores e funcionários.',
}

export default function Page() {
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="tag">Comparador</p>
          <h1 className="d">
            Lado a <em>lado</em>
          </h1>
          <p>Escolha duas empresas e compare.</p>
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <Compare />
        </div>
      </section>
    </>
  )
}
