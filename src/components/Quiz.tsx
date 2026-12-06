'use client'
import { useEffect, useState } from 'react'
import { gerarPerguntas, type Pergunta } from '@/lib/quiz'
import { fonte } from '@/data/fontes'

export function Quiz() {
  const [qs, setQs] = useState<Pergunta[] | null>(null)
  const [i, setI] = useState(0)
  const [esc, setEsc] = useState<number | null>(null)
  const [pts, setPts] = useState(0)
  const novo = () => {
    setQs(gerarPerguntas(Date.now() % 2147483647))
    setI(0)
    setEsc(null)
    setPts(0)
  }
  useEffect(novo, [])
  if (!qs) return <p>Carregando perguntas…</p>
  if (i >= qs.length)
    return (
      <div className="box qz" aria-live="polite">
        <h2 className="d">
          Você acertou {pts} de {qs.length}
        </h2>
        <p style={{ margin: '12px 0 24px' }}>
          Cada resposta tem uma fonte para você conferir na página da empresa.
        </p>
        <button className="pill" onClick={novo}>
          Jogar de novo
        </button>
      </div>
    )
  const q = qs[i]
  return (
    <div className="qz">
      <div className="prog" aria-hidden="true">
        <i style={{ width: `${(i / qs.length) * 100}%` }} />
      </div>
      <p className="tag">
        Pergunta {i + 1} de {qs.length}
      </p>
      <h2 className="d" style={{ fontSize: 'clamp(34px,6vw,64px)', margin: '14px 0 28px' }}>
        {q.texto}
      </h2>
      {q.opcoes.map((o, k) => (
        <button
          key={o}
          className={`opt ${esc !== null ? (k === q.correta ? 'ok' : k === esc ? 'bad' : '') : ''}`}
          disabled={esc !== null}
          onClick={() => {
            setEsc(k)
            if (k === q.correta) setPts((p) => p + 1)
          }}
        >
          {o}
        </button>
      ))}
      {esc !== null && (
        <div className="box" style={{ marginTop: 18 }} aria-live="polite">
          <p>
            <strong>{esc === q.correta ? 'Certo!' : 'Não foi dessa vez.'}</strong> {q.explicacao}
          </p>
          <p style={{ fontSize: 13, marginTop: 8 }}>
            Fonte:{' '}
            <a className="y" href={fonte(q.fonte).url} target="_blank" rel="noopener noreferrer">
              {fonte(q.fonte).titulo}
            </a>
          </p>
          <button
            className="pill"
            style={{ marginTop: 16 }}
            onClick={() => {
              setI(i + 1)
              setEsc(null)
            }}
          >
            {i + 1 === qs.length ? 'Ver resultado' : 'Próxima'}
          </button>
        </div>
      )}
    </div>
  )
}
