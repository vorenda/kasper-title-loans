import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-background)' }}>
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold mb-4" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>404</h1>
        <h2 className="text-2xl mb-4" style={{ color: 'var(--color-text)' }}>Page Not Found</h2>
        <p className="mb-8" style={{ color: 'var(--color-text-muted)' }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/" className="btn btn-primary">
            Go Home
          </Link>
          <Link href="/locations" className="btn btn-secondary">
            Find a Location
          </Link>
        </div>
      </div>
    </div>
  )
}
