import { fonte } from '@/data/fontes'

export function Fontes({ ids }: { ids: string[] }) {
  return (
    <>
      {[...new Set(ids)].map((id, i) => {
        const f = fonte(id)
        return (
          <span key={id}>
            {i > 0 && ' · '}
            <a href={f.url} target="_blank" rel="noopener noreferrer">
              {f.titulo}
            </a>
          </span>
        )
      })}
    </>
  )
}

export function ChipsFontes({ ids }: { ids: string[] }) {
  return (
    <div className="srcs">
      {[...new Set(ids)].map((id) => {
        const f = fonte(id)
        return (
          <a key={id} href={f.url} target="_blank" rel="noopener noreferrer">
            {f.titulo} ↗
          </a>
        )
      })}
    </div>
  )
}
