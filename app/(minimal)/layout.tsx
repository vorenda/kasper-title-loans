import Link from 'next/link'
import { businessInfo } from '@/lib/data'

export default function MinimalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-background)' }}>
      {/* Minimal Header - Just Logo */}
      <header className="py-4" style={{ borderBottom: '1px solid var(--color-border)' }}>
        <div className="container mx-auto px-4">
          <Link href="/" className="text-xl font-bold" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>
            {businessInfo.name.split(' ')[0]} <span style={{ color: 'var(--color-accent)' }}>{businessInfo.name.split(' ').slice(1).join(' ')}</span>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      {/* Minimal Footer */}
      <footer className="py-4" style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-background-alt)' }}>
        <div className="container mx-auto px-4 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
          <div className="flex flex-wrap justify-center gap-4 mb-2">
            <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <span>|</span>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <span>|</span>
            <Link href="/e-consent" className="hover:underline">E-Consent</Link>
          </div>
          <p>&copy; {new Date().getFullYear()} {businessInfo.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
