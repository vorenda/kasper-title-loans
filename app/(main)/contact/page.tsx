import Link from 'next/link'
import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { businessInfo, states } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Kasper Title Loans. Call us, email us, or visit one of our locations. We are here to help with your title loan questions.',
}

export default function ContactPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Contact <span style={{ color: 'var(--color-accent)' }}>Us</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
            Have questions? We are here to help. Reach out to us by phone, email, or visit one of our locations.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="card text-center">
              <span className="text-4xl block mb-4">&#128222;</span>
              <h2 className="text-xl font-bold mb-2">Call Us</h2>
              <a href={`tel:${businessInfo.phone.replace(/[^0-9+]/g, '')}`} className="text-lg font-semibold" style={{ color: 'var(--color-accent)' }}>
                {businessInfo.phone}
              </a>
              <p className="text-sm mt-2" style={{ color: 'var(--color-text-muted)' }}>Mon-Fri 9am-6pm, Sat 10am-4pm</p>
            </div>
            <div className="card text-center">
              <span className="text-4xl block mb-4">&#9993;</span>
              <h2 className="text-xl font-bold mb-2">Email Us</h2>
              <a href={`mailto:${businessInfo.email}`} className="text-lg font-semibold" style={{ color: 'var(--color-accent)' }}>
                {businessInfo.email}
              </a>
              <p className="text-sm mt-2" style={{ color: 'var(--color-text-muted)' }}>We respond within 24 hours</p>
            </div>
            <div className="card text-center">
              <span className="text-4xl block mb-4">&#128205;</span>
              <h2 className="text-xl font-bold mb-2">Visit Us</h2>
              <Link href="/locations" className="text-lg font-semibold" style={{ color: 'var(--color-accent)' }}>
                Find a Location
              </Link>
              <p className="text-sm mt-2" style={{ color: 'var(--color-text-muted)' }}>Multiple locations across 4 states</p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="section section-alt">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8" style={{ fontFamily: 'var(--font-display)' }}>Our Locations</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {states.map((state) => (
              <Link key={state.slug} href={`/locations/${state.slug}`} className="card text-center hover:border-[var(--color-accent)]">
                <h3 className="font-bold mb-1">{state.name}</h3>
                <span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>{state.cityCount} cities</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8" style={{ fontFamily: 'var(--font-display)' }}>Common Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="card">
              <h3 className="font-bold mb-2">What are your business hours?</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>Most locations are open Monday-Friday 9am-6pm and Saturday 10am-4pm. Hours may vary by location.</p>
            </div>
            <div className="card">
              <h3 className="font-bold mb-2">How quickly can I get approved?</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>Most applications are approved within 15-30 minutes. Same-day funding is available for approved loans.</p>
            </div>
            <div className="card">
              <h3 className="font-bold mb-2">Do I need an appointment?</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>No appointment necessary! Walk-ins are welcome at all locations. You can also start your application online to save time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Ready to Get Started?</h2>
          <p className="text-lg mb-8" style={{ color: 'var(--color-text-muted)' }}>
            Apply online now or give us a call. We are here to help.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/apply" className="btn btn-primary btn-lg">Apply Now</Link>
            <a href={`tel:${businessInfo.phone.replace(/[^0-9+]/g, '')}`} className="btn btn-secondary btn-lg">Call {businessInfo.phone}</a>
          </div>
        </div>
      </section>
    </>
  )
}
