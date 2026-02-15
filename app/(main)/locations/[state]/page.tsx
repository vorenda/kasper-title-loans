import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { states, services, businessInfo, slugify } from '@/lib/data'

interface Props {
  params: Promise<{ state: string }>
}

export async function generateStaticParams() {
  return states.map((state) => ({
    state: state.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: stateSlug } = await params
  const state = states.find((s) => s.slug === stateSlug)

  if (!state) {
    return { title: 'State Not Found' }
  }

  return {
    title: `Title Loans in ${state.name}`,
    description: `Find ${businessInfo.name} locations in ${state.name}. We serve ${state.cities.join(', ')} and more. Fast approvals, competitive rates.`,
    alternates: {
      canonical: `/locations/${state.slug}`,
    },
  }
}

export default async function StatePage({ params }: Props) {
  const { state: stateSlug } = await params
  const state = states.find((s) => s.slug === stateSlug)

  if (!state) {
    notFound()
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Locations', href: '/locations' },
    { label: state.name, href: `/locations/${state.slug}` },
  ]

  // Schema markup
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": `${businessInfo.name} - ${state.name}`,
    "description": `Title loan services in ${state.name}`,
    "areaServed": {
      "@type": "State",
      "name": state.name
    },
    "provider": {
      "@type": "FinancialService",
      "name": businessInfo.name
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <Breadcrumbs items={breadcrumbs} />

      {/* Hero */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Title Loans in <span style={{ color: 'var(--color-accent)' }}>{state.name}</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto mb-8" style={{ color: 'var(--color-text-muted)' }}>
            {businessInfo.name} serves {state.cityCount}+ cities across {state.name}. Find your nearest location for fast, friendly title loan service.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/apply" className="btn btn-primary btn-lg">Apply Now</Link>
            <Link href={`tel:${businessInfo.phone.replace(/[^0-9+]/g, '')}`} className="btn btn-secondary btn-lg">Call {businessInfo.phone}</Link>
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="section">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8" style={{ fontFamily: 'var(--font-display)' }}>
            Our {state.name} Locations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {state.cities.map((city) => (
              <Link
                key={city}
                href={`/locations/${state.slug}/${slugify(city)}`}
                className="card block hover:border-[var(--color-accent)] group text-center"
              >
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>{city}</h3>
                <p style={{ color: 'var(--color-text-muted)' }} className="mb-4">
                  Title loans in {city}, {state.code}
                </p>
                <span className="font-semibold group-hover:underline" style={{ color: 'var(--color-accent)' }}>
                  View Location &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="section section-alt">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8" style={{ fontFamily: 'var(--font-display)' }}>
            Services Available in {state.name}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="card text-center hover:border-[var(--color-accent)]">
                <span className="block text-2xl mb-2">
                  {service.icon === 'car' && '🚗'}
                  {service.icon === 'auto' && '🚙'}
                  {service.icon === 'online' && '💻'}
                  {service.icon === 'fast' && '⚡'}
                  {service.icon === 'refinance' && '📈'}
                  {service.icon === 'motorcycle' && '🏍'}
                  {service.icon === 'credit' && '✅'}
                  {service.icon === 'pawn' && '🏦'}
                </span>
                <span className="text-sm font-semibold">{service.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: 'var(--font-display)' }}>
            Why Choose {businessInfo.name} in {state.name}?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="card">
              <span className="text-4xl block mb-4">⚡</span>
              <h3 className="text-xl font-bold mb-2">Same-Day Funding</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>Get approved and funded in as little as 30 minutes.</p>
            </div>
            <div className="card">
              <span className="text-4xl block mb-4">🚗</span>
              <h3 className="text-xl font-bold mb-2">Keep Your Car</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>Continue driving your vehicle while you repay.</p>
            </div>
            <div className="card">
              <span className="text-4xl block mb-4">✅</span>
              <h3 className="text-xl font-bold mb-2">Bad Credit OK</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>Approval based on vehicle value, not credit score.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Ready to Get Cash in {state.name}?
          </h2>
          <p className="text-lg mb-8" style={{ color: 'var(--color-text-muted)' }}>
            Apply online now or visit one of our {state.name} locations today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/apply" className="btn btn-primary btn-lg">Apply Now</Link>
            <Link href={`tel:${businessInfo.phone.replace(/[^0-9+]/g, '')}`} className="btn btn-secondary btn-lg">Call {businessInfo.phone}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
