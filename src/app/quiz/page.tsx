import type { Metadata } from 'next'
import { Quiz } from '@/components/Quiz'

export const metadata: Metadata = {
  title: 'Quiz',
  description: 'Teste o que você sabe sobre a história das empresas. Cada resposta tem fonte.',
}

export default function Page() {
  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <p className="tag">Quiz</p>
          <h1 className="d">
            Quanto você <em>sabe</em>?
          </h1>
          <p>Oito perguntas sorteadas. Cada resposta aponta para a fonte.</p>
        </div>
      </div>
      <section className="sec" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <Quiz />
        </div>
      </section>
    </>
  )
}
