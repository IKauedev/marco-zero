import Link from 'next/link'

export function Brand({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Marco Zero">
      <rect width="48" height="48" rx="14" fill="#ffd60a" />
      <path d="M24 37C24 37 12 27 12 19a12 12 0 0 1 24 0c0 8-12 18-12 18Z" fill="#0a0a0a" />
      <circle cx="24" cy="19" r="5" fill="#ffd60a" />
      <rect x="15" y="40" width="18" height="4" rx="2" fill="#0a0a0a" />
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
