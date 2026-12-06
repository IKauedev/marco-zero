import { getSource } from '@/data/sources'

export function SourceList({ ids }: { ids: string[] }) {
  return (
    <>
      {[...new Set(ids)].map((id, i) => {
        const f = getSource(id)
        return (
          <span key={id}>
            {i > 0 && ' · '}
            <a href={f.url} target="_blank" rel="noopener noreferrer">
              {f.title}
            </a>
          </span>
        )
      })}
    </>
  )
}

export function SourceChips({ ids }: { ids: string[] }) {
  return (
    <div className="srcs">
      {[...new Set(ids)].map((id) => {
        const f = getSource(id)
        return (
          <a key={id} href={f.url} target="_blank" rel="noopener noreferrer">
            {f.title} ↗
          </a>
        )
      })}
    </div>
  )
}
