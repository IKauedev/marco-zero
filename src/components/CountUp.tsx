'use client'
import { useEffect, useRef, useState } from 'react'

export function CountUp({ to, ms = 1400 }: { to: number; ms?: number }) {
  const [v, setV] = useState(0)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setV(to)
      return
    }
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const f = (t: number) => {
        const p = Math.min(1, (t - t0) / ms)
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(f)
      }
      requestAnimationFrame(f)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [to, ms])
  return <b ref={ref}>{v}</b>
}
