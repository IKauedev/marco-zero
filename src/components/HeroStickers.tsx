'use client'
import { useEffect, useRef, useState } from 'react'

export type Sticker = { slug: string; name: string; src: string }

// Positions (percent of the hero) and depth of each sticker.
const SPOTS = [
  { x: 76, y: 12, d: 22, r: -8 },
  { x: 89, y: 22, d: 34, r: 7 },
  { x: 79, y: 40, d: 16, r: -4 },
  { x: 91, y: 52, d: 28, r: 9 },
  { x: 74, y: 62, d: 40, r: 5 },
  { x: 87, y: 74, d: 12, r: -10 },
]

/** Company logos floating around the title, following the mouse. Click one to make it pop. */
export function HeroStickers({ items }: { items: Sticker[] }) {
  const box = useRef<HTMLDivElement>(null)
  const [pop, setPop] = useState<string | null>(null)

  useEffect(() => {
    const el = box.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0
    const move = (e: PointerEvent) => {
      tx = e.clientX / innerWidth - 0.5
      ty = e.clientY / innerHeight - 0.5
    }
    const loop = () => {
      cx += (tx - cx) * 0.08
      cy += (ty - cy) * 0.08
      el.style.setProperty('--mx', String(cx))
      el.style.setProperty('--my', String(cy))
      raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', move, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <div className="stickers" ref={box}>
      {items.slice(0, SPOTS.length).map((s, i) => {
        const p = SPOTS[i]
        return (
          <button
            key={s.slug}
            type="button"
            className={`sticker ${pop === s.slug ? 'pop' : ''}`}
            style={
              {
                left: `${p.x}%`,
                top: `${p.y}%`,
                '--d': p.d,
                '--r': `${p.r}deg`,
                animationDelay: `${i * -0.8}s`,
              } as React.CSSProperties
            }
            onClick={() => {
              setPop(s.slug)
              setTimeout(() => setPop(null), 400)
            }}
            aria-label={s.name}
            tabIndex={-1}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt="" />
          </button>
        )
      })}
    </div>
  )
}
