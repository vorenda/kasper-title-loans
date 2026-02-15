import Link from 'next/link'
import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { states, businessInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Title Loan Locations',
  description: 'Find Kasper Title Loans locations near you. We serve California, Texas, Washington, and Florida with fast, friendly title loan services.',
}

export default function LocationsPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Locations', href: '/locations' },
  ]

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Find a <span style={{ color: 'var(--color-accent)' }}>Location</span> Near You
          </h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
            {businessInfo.name} serves customers across multiple states. Find your nearest branch for fast, friendly service.
          </p>
        </div>
      </section>

      {/* States Grid */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {states.map((state) => (
              <Link key={state.slug} href={`/locations/${state.slug}`} className="card block hover:border-[var(--color-accent)] group">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>{state.name}</h2>
                    <span className="text-lg" style={{ color: 'var(--color-accent)' }}>{state.cityCount} Cities</span>
                  </div>
                  <span className="text-4xl">
                    {state.code === 'CA' && '☀️'}
                    {state.code === 'TX' && '🤠'}
                    {state.code === 'WA' && '🌲'}
                    {state.code === 'FL' && '🌴'}
                  </span>
                </div>
                <p style={{ color: 'var(--color-text-muted)' }} className="mb-4">
                  Find {businessInfo.name} locations throughout {state.name}. Fast approvals, competitive rates, and friendly service.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {state.cities.slice(0, 4).map((city) => (
                    <span key={city} className="px-3 py-1 rounded-full text-sm" style={{ background: 'var(--color-background-alt)', color: 'var(--color-text-muted)' }}>
                      {city}
                    </span>
                  ))}
                </div>
                <span className="font-semibold group-hover:underline" style={{ color: 'var(--color-accent)' }}>
                  View All {state.name} Locations &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-alt">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Ready to Get Started?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
            Apply online from anywhere, or visit one of our locations for in-person service.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/apply" className="btn btn-primary btn-lg">Apply Online</Link>
            <Link href={`tel:${businessInfo.phone.replace(/[^0-9+]/g, '')}`} className="btn btn-secondary btn-lg">Call {businessInfo.phone}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
