import type { Series } from '@/data/types'
import { SourceList } from './SourceLinks'

function format(v: number) {
  return v.toLocaleString('pt-BR', { maximumFractionDigits: v < 100 ? 1 : 0 })
}

export function SeriesChart({ title: title, series: series }: { title: string; series: Series }) {
  const W = 640,
    H = 300,
    pad = { t: 36, r: 12, b: 36, l: 12 }
  const max = Math.max(...series.data.map((d) => d[1]))
  const n = series.data.length
  const slot = (W - pad.l - pad.r) / n
  const bw = Math.min(70, slot * 0.62)
  const summary = series.data.map(([a, v]) => `${a}: ${format(v)}`).join('; ')
  return (
    <figure className="fig">
      <h3 className="d">{title}</h3>
      <p className="sub">
        {series.label} ({series.unit})
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${series.label}. ${summary}`}>
        <line className="axis" x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} />
        {series.data.map(([year, v], i) => {
          const h = ((H - pad.t - pad.b) * v) / max
          const x = pad.l + slot * i + (slot - bw) / 2
          const y = H - pad.b - h
          return (
            <g key={year}>
              <rect className="bar-v" x={x} y={y} width={bw} height={h} rx={8} />
              <text className="val" x={x + bw / 2} y={y - 8} textAnchor="middle">
                {format(v)}
              </text>
              <text className="lbl" x={x + bw / 2} y={H - 12} textAnchor="middle">
                {year}
              </text>
            </g>
          )
        })}
      </svg>
      <figcaption>
        Fonte: <SourceList ids={series.sources} />. {series.note}{' '}
        {series.verified ??
          'Valores digitados a partir dos relatórios; confira no documento oficial.'}
      </figcaption>
    </figure>
  )
}

export function HorizontalBars({
  items: items,
  unit: unit,
}: {
  items: { label: string; value: number }[]
  unit: string
}) {
  const max = Math.max(...items.map((i) => i.value))
  return (
    <div role="list">
      {items.map((i) => (
        <div className="hbar" role="listitem" key={i.label}>
          <span>{i.label}</span>
          <span className="t" aria-hidden="true">
            <i style={{ width: `${Math.max(3, (i.value / max) * 100)}%` }} />
          </span>
          <b>
            {i.value}
            <span className="sr-only" style={{ position: 'absolute', left: -9999 }}>
              {' '}
              {unit}
            </span>
          </b>
        </div>
      ))}
    </div>
  )
}
