'use client'
import { useEffect, useState } from 'react'
import { generateQuestions, type Question } from '@/lib/quiz'
import { getSource } from '@/data/sources'

export function Quiz() {
  const [questions, setQuestions] = useState<Question[] | null>(null)
  const [i, setI] = useState(0)
  const [escaped, setEscaped] = useState<number | null>(null)
  const [points, setPoints] = useState(0)
  const novo = () => {
    setQuestions(generateQuestions(Date.now() % 2147483647))
    setI(0)
    setEscaped(null)
    setPoints(0)
  }
  useEffect(novo, [])
  if (!questions) return <p>Carregando perguntas…</p>
  if (i >= questions.length)
    return (
      <div className="box qz" aria-live="polite">
        <h2 className="d">
          Você acertou {points} de {questions.length}
        </h2>
        <p style={{ margin: '12px 0 24px' }}>
          Cada resposta tem uma fonte para você conferir na página da empresa.
        </p>
        <button className="pill" onClick={novo}>
          Jogar de novo
        </button>
      </div>
    )
  const q = questions[i]
  return (
    <div className="qz">
      <div className="prog" aria-hidden="true">
        <i style={{ width: `${(i / questions.length) * 100}%` }} />
      </div>
      <p className="tag">
        Pergunta {i + 1} de {questions.length}
      </p>
      <h2 className="d" style={{ fontSize: 'clamp(34px,6vw,64px)', margin: '14px 0 28px' }}>
        {q.text}
      </h2>
      {q.options.map((o, k) => (
        <button
          key={o}
          className={`opt ${escaped !== null ? (k === q.correct ? 'ok' : k === escaped ? 'bad' : '') : ''}`}
          disabled={escaped !== null}
          onClick={() => {
            setEscaped(k)
            if (k === q.correct) setPoints((p) => p + 1)
          }}
        >
          {o}
        </button>
      ))}
      {escaped !== null && (
        <div className="box" style={{ marginTop: 18 }} aria-live="polite">
          <p>
            <strong>{escaped === q.correct ? 'Certo!' : 'Não foi dessa vez.'}</strong>{' '}
            {q.explanation}
          </p>
          <p style={{ fontSize: 13, marginTop: 8 }}>
            Fonte:{' '}
            <a
              className="y"
              href={getSource(q.getSource).url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {getSource(q.getSource).title}
            </a>
          </p>
          <button
            className="pill"
            style={{ marginTop: 16 }}
            onClick={() => {
              setI(i + 1)
              setEscaped(null)
            }}
          >
            {i + 1 === questions.length ? 'Ver resultado' : 'Próxima'}
          </button>
        </div>
      )}
    </div>
  )
}
