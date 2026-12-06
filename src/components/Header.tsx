'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from './Brand'
import { SearchBox } from './SearchBox'

const LINKS = [
  ['/empresas/', 'Empresas'],
  ['/pessoas/', 'Pessoas'],
  ['/colecoes/', 'Coleções'],
  ['/linha-do-tempo/', 'Linha do tempo'],
  ['/comparador/', 'Comparador'],
  ['/mapa/', 'Mapa'],
  ['/quiz/', 'Quiz'],
  ['/fontes/', 'Fontes'],
] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const path = usePathname()
  useEffect(() => setOpen(false), [path])
  return (
    <header className="hd">
      <div className="hd-in">
        <Logo />
        <SearchBox />
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
        <nav id="menu" className={`nav ${open ? 'open' : ''}`} aria-label="Principal">
          {LINKS.map(([href, nome]) => (
            <Link key={href} href={href} aria-current={path.startsWith(href) ? 'page' : undefined}>
              {nome}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
