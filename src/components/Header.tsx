'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from './Brand'
import { SearchBox } from './SearchBox'
import { COMPANIES, PEOPLE } from '@/lib/catalog'

type NavItem = { href: string; label: string; hint: string; count?: number }

const NAV: NavItem[] = [
  { href: '/empresas/', label: 'Empresas', hint: 'Todas as histórias', count: COMPANIES.length },
  { href: '/pessoas/', label: 'Pessoas', hint: 'Fundadores e equipe', count: PEOPLE.length },
  { href: '/colecoes/', label: 'Coleções', hint: 'Por tema' },
  { href: '/linha-do-tempo/', label: 'Linha do tempo', hint: 'Todos os marcos' },
  { href: '/comparador/', label: 'Comparador', hint: 'Lado a lado' },
  { href: '/mapa/', label: 'Mapa', hint: 'Onde nasceram' },
  { href: '/quiz/', label: 'Quiz', hint: 'Teste o que sabe' },
  { href: '/fontes/', label: 'Fontes', hint: 'De onde vêm os dados' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const path = usePathname()

  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with Escape and stop the page behind it from scrolling.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <header className="hd" data-scrolled={scrolled || undefined} data-open={open || undefined}>
      <div className="hd-top">
        <Logo />
        <SearchBox />
        <Link href="/quiz/" className="hd-cta">
          Fazer o quiz
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <span className="menu-ico" aria-hidden="true" />
          {open ? 'Fechar' : 'Menu'}
        </button>
      </div>
      <nav id="menu" className="hd-nav" aria-label="Principal">
        <ul>
          {NAV.map((item) => {
            const active = path.startsWith(item.href)
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={active ? 'page' : undefined}>
                  <span className="nav-label">
                    {item.label}
                    {item.count !== undefined && <b className="nav-count">{item.count}</b>}
                  </span>
                  <small>{item.hint}</small>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
