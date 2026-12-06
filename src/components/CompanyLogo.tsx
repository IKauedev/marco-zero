import credits from '@/data/logo-credits.json'
import type { Company } from '@/data/types'

const WITH_LOGO = new Set(Object.keys(credits))
export const hasLogo = (slug: string) => WITH_LOGO.has(slug)

export function CompanyLogo({
  e,
  size: size,
}: {
  e: Pick<Company, 'slug' | 'short' | 'name'>
  size?: 'sm' | 'lg'
}) {
  if (hasLogo(e.slug)) {
    return (
      <span className={`logo-tile ${size ?? ''}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/logos/${e.slug}.${(credits as Record<string, { ext?: string }>)[e.slug]?.ext ?? 'svg'}`}
          alt={`Logo ${e.name}`}
          loading="lazy"
        />
      </span>
    )
  }
  return (
    <span className={`logo-tile mono ${size ?? ''}`} role="img" aria-label={`Selo ${e.name}`}>
      {e.short}
    </span>
  )
}
