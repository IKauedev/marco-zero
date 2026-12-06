import creditos from '@/data/logos-creditos.json'
import type { Empresa } from '@/data/types'

const COM_LOGO = new Set(Object.keys(creditos))
export const temLogo = (slug: string) => COM_LOGO.has(slug)

export function LogoEmpresa({
  e,
  tamanho,
}: {
  e: Pick<Empresa, 'slug' | 'curto' | 'nome'>
  tamanho?: 'sm' | 'lg'
}) {
  if (temLogo(e.slug)) {
    return (
      <span className={`logo-tile ${tamanho ?? ''}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/logos/${e.slug}.${(creditos as Record<string, { ext?: string }>)[e.slug]?.ext ?? 'svg'}`}
          alt={`Logo ${e.nome}`}
          loading="lazy"
        />
      </span>
    )
  }
  return (
    <span className={`logo-tile mono ${tamanho ?? ''}`} role="img" aria-label={`Selo ${e.nome}`}>
      {e.curto}
    </span>
  )
}
