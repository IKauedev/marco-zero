'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { search } from '@/lib/catalog'

export function SearchBox() {
  const [q, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(-1)
  const router = useRouter()
  const ref = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [focused, setFocused] = useState(false)
  const res = useMemo(() => search(q), [q])
  // Press "/" anywhere on the page to jump to the search field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const typing = target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault()
        input.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const go = (href: string) => {
    setOpen(false)
    setQuery('')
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
        ref={input}
        type="search"
        role="combobox"
        aria-expanded={open && q.length > 0}
        aria-controls="res"
        aria-label="Buscar empresas e pessoas"
        placeholder="Buscar empresa ou pessoa"
        value={q}
        autoComplete="off"
        onChange={(e) => {
          setQuery(e.target.value)
          setOpen(true)
          setSelected(-1)
        }}
        onFocus={() => {
          setOpen(true)
          setFocused(true)
        }}
        onBlurCapture={() => setFocused(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            setSelected((s) => Math.min(res.length - 1, s + 1))
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setSelected((s) => Math.max(-1, s - 1))
          } else if (e.key === 'Enter' && res.length) go(res[Math.max(0, selected)].href)
          else if (e.key === 'Escape') setOpen(false)
        }}
      />
      {!focused && !q && (
        <kbd className="search-key" aria-hidden="true">
          /
        </kbd>
      )}
      {open && q.trim() && (
        <ul className="sr" id="res" role="listbox">
          {res.length === 0 && <li className="none">Nada encontrado para “{q}”.</li>}
          {res.map((r, i) => (
            <li key={r.href} role="option" aria-selected={i === selected}>
              <Link
                href={r.href}
                className={i === selected ? 'on' : ''}
                onClick={() => {
                  setOpen(false)
                  setQuery('')
                }}
              >
                <strong>{r.title}</strong>
                <small>
                  {r.type === 'company' ? 'Empresa' : 'Pessoa'} · {r.sub}
                </small>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
