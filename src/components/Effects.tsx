'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

const SEEN = 'marco-zero-loader-v1'
const REVEAL =
  '.pagehead .wrap > *, .sh, .box, .grid > *, .tl-item, .leader, .people-list > *, .cards > *'

const scrollableAncestor = (el: Element | null) => {
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    const o = getComputedStyle(n).overflowY
    if ((o === 'auto' || o === 'scroll') && n.scrollHeight > n.clientHeight) return true
  }
  return false
}

/** Page-wide effects: loader, cursor, smooth scroll, reveal on scroll, progress bar, back to top. */
export function Effects() {
  const path = usePathname()
  const [pct, setPct] = useState(0)
  const [loading, setLoading] = useState(true)
  const [up, setUp] = useState(false)
  const bar = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const sync = useRef<() => void>(() => {})

  // Loader: only on the first visit of the session.
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || sessionStorage.getItem(SEEN)) {
      setLoading(false)
      return
    }
    document.body.classList.add('is-loading')
    const t0 = performance.now()
    let raf = 0
    const f = (t: number) => {
      const p = Math.min(1, (t - t0) / 1100)
      setPct(Math.round(100 * (1 - Math.pow(1 - p, 2))))
      if (p < 1) raf = requestAnimationFrame(f)
      else
        setTimeout(() => {
          sessionStorage.setItem(SEEN, '1')
          document.body.classList.remove('is-loading')
          setLoading(false)
        }, 250)
    }
    raf = requestAnimationFrame(f)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Cursor (dot + ring), mouse only.
  useEffect(() => {
    if (
      !matchMedia('(pointer: fine)').matches ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const root = document.documentElement
    root.classList.add('has-cursor')
    let x = innerWidth / 2,
      y = innerHeight / 2,
      rx = x,
      ry = y,
      raf = 0
    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      root.classList.add('cursor-on')
      const t = e.target as Element | null
      const hot = !!t?.closest('a, button, [role=button], summary, label, select')
      const txt = !!t?.closest('input, textarea')
      ring.current?.classList.toggle('hot', hot)
      root.classList.toggle('cursor-text', txt)
    }
    const leave = () => root.classList.remove('cursor-on')
    const loop = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      root.classList.remove('has-cursor', 'cursor-on', 'cursor-text')
    }
  }, [])

  // Smooth wheel scroll (inertia), mouse wheel only.
  useEffect(() => {
    if (
      !matchMedia('(pointer: fine)').matches ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const root = document.documentElement
    root.classList.add('smooth')
    let target = scrollY,
      cur = scrollY,
      raf = 0,
      busy = false
    const max = () => root.scrollHeight - innerHeight
    const step = () => {
      cur += (target - cur) * 0.12
      if (Math.abs(target - cur) < 0.5) {
        cur = target
        busy = false
      }
      scrollTo(0, cur)
      if (busy) raf = requestAnimationFrame(step)
    }
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      const el = e.target as Element | null
      if (el?.closest('.leaflet-container, textarea, select, [data-no-smooth]')) return
      if (scrollableAncestor(el) || document.body.classList.contains('is-loading')) return
      e.preventDefault()
      if (!busy) cur = target = scrollY
      target = Math.max(0, Math.min(max(), target + e.deltaY * (e.deltaMode === 1 ? 32 : 1)))
      if (!busy) {
        busy = true
        raf = requestAnimationFrame(step)
      }
    }
    const onScroll = () => {
      if (!busy) cur = target = scrollY
    }
    sync.current = () => {
      cancelAnimationFrame(raf)
      busy = false
      cur = target = scrollY
    }
    addEventListener('wheel', onWheel, { passive: false })
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('wheel', onWheel)
      removeEventListener('scroll', onScroll)
      root.classList.remove('smooth')
    }
  }, [])

  // Progress bar and back-to-top button.
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`
      setUp(scrollY > 700)
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  // Reveal on scroll; runs again at every page change.
  useEffect(() => {
    sync.current()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      (list) =>
        list.forEach((en) => {
          if (!en.isIntersecting) return
          en.target.classList.add('in')
          io.unobserve(en.target)
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    const els = document.querySelectorAll<HTMLElement>(REVEAL)
    els.forEach((el, i) => {
      if (el.closest('.hero')) return
      el.classList.add('reveal')
      el.style.setProperty('--d', `${(i % 4) * 70}ms`)
      io.observe(el)
    })
    return () => io.disconnect()
  }, [path])

  return (
    <>
      {loading && (
        <div className="loader" role="status" aria-live="polite">
          <p className="mono">Carregando o universo</p>
          <b className="d">{pct}%</b>
          <span style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
      )}
      <div className="progress" aria-hidden="true">
        <div ref={bar} />
      </div>
      <div className="cur-ring" ref={ring} aria-hidden="true" />
      <div className="cur-dot" ref={dot} aria-hidden="true" />
      <button
        type="button"
        className={`to-top ${up ? 'on' : ''}`}
        aria-label="Voltar ao topo"
        onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </>
  )
}
