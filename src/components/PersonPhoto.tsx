import credits from '@/data/photo-credits.json'

type Credit = { ext: string; page: string; license: string; author: string }
const CREDITS = credits as Record<string, Credit>

export const photoOf = (slug: string): Credit | undefined => CREDITS[slug]

const initials = (name: string) =>
  name
    .split(' ')
    .filter((part) => /^[A-ZÀ-Ý]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

/** Round portrait from Wikimedia Commons, or the person's initials when there is no free photo. */
export function PersonPhoto({
  slug,
  name,
  size = 'md',
}: {
  slug: string
  name: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const credit = photoOf(slug)
  return (
    <span className={`avatar avatar-${size}`}>
      {credit ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/photos/${slug}.${credit.ext}`} alt={`Retrato de ${name}`} loading="lazy" />
      ) : (
        <span aria-hidden="true">{initials(name)}</span>
      )}
    </span>
  )
}

export function PhotoCredit({ slug }: { slug: string }) {
  const credit = photoOf(slug)
  if (!credit) return null
  return (
    <small className="photo-credit">
      Foto: {credit.author},{' '}
      <a href={credit.page} target="_blank" rel="noopener noreferrer">
        {credit.license}
      </a>{' '}
      (Wikimedia Commons)
    </small>
  )
}
