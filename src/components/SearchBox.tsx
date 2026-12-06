'use client'
import { useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { buscar } from '@/lib/dados'

export function SearchBox() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [sel, setSel] = useState(-1)
  const router = useRouter()
  const ref = useRef<HTMLDivElement>(null)
  const res = useMemo(() => buscar(q), [q])
  const go = (href: string) => {
    setOpen(false)
    setQ('')
    router.push(href)
  }
  return (
    <div
      className="search"
      ref={ref}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        role="combobox"
        aria-expanded={open && q.length > 0}
        aria-controls="res"
        aria-label="Buscar empresas e pessoas"
        placeholder="Buscar empresa ou pessoa"
        value={q}
        autoComplete="off"
        onChange={(e) => {
          setQ(e.target.value)
          setOpen(true)
          setSel(-1)
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            setSel((s) => Math.min(res.length - 1, s + 1))
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setSel((s) => Math.max(-1, s - 1))
          } else if (e.key === 'Enter' && res.length) go(res[Math.max(0, sel)].href)
          else if (e.key === 'Escape') setOpen(false)
        }}
      />
      {open && q.trim() && (
        <ul className="sr" id="res" role="listbox">
          {res.length === 0 && <li className="none">Nada encontrado para “{q}”.</li>}
          {res.map((r, i) => (
            <li key={r.href} role="option" aria-selected={i === sel}>
              <Link
                href={r.href}
                className={i === sel ? 'on' : ''}
                onClick={() => {
                  setOpen(false)
                  setQ('')
                }}
              >
                <strong>{r.titulo}</strong>
                <small>
                  {r.tipo === 'empresa' ? 'Empresa' : 'Pessoa'} · {r.sub}
                </small>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
