import Link from 'next/link'

export function Brand({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Marco Zero">
      <rect width="48" height="48" rx="14" fill="#ffd60a" />
      <ellipse cx="24" cy="24" rx="11" ry="15" fill="none" stroke="#0a0a0a" strokeWidth="6" />
      <circle cx="24" cy="24" r="3.4" fill="#0a0a0a" />
    </svg>
  )
}

export function Logo() {
  return (
    <Link href="/" className="brand" aria-label="Marco Zero, página inicial">
      <Brand />
      <span className="d">
        Marco <em>Zero</em>
      </span>
    </Link>
  )
}
