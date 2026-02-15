import Link from 'next/link'
import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { businessInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Kasper Title Loans - our mission, values, and commitment to providing fast, fair, and transparent title loan services.',
}

export default function AboutPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
  ]

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            About <span style={{ color: 'var(--color-accent)' }}>{businessInfo.name}</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
            Fast, fair, and transparent title loans when you need them most. We are here to help you get back on track.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>Our Mission</h2>
            <p className="text-lg mb-6" style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
              At {businessInfo.name}, we believe everyone deserves access to fair financial services when they need them most. Life can throw unexpected challenges your way - a medical emergency, car repair, or urgent bill that cannot wait. We are here to provide a solution.
            </p>
            <p className="text-lg mb-6" style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
              Our mission is simple: to provide fast, fair, and transparent title loans to hardworking people who need quick access to cash. We focus on your vehicle&apos;s value and your ability to repay, not your credit score. This allows us to say yes when others say no.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-alt">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ fontFamily: 'var(--font-display)' }}>Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card text-center">
              <span className="text-4xl block mb-4">&#128077;</span>
              <h3 className="text-xl font-bold mb-2">Transparency</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>
                No hidden fees, no surprises. We clearly disclose all terms and costs before you sign anything.
              </p>
            </div>
            <div className="card text-center">
              <span className="text-4xl block mb-4">&#9889;</span>
              <h3 className="text-xl font-bold mb-2">Speed</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>
                When you need cash fast, we deliver. Most customers are approved and funded the same day.
              </p>
            </div>
            <div className="card text-center">
              <span className="text-4xl block mb-4">&#128153;</span>
              <h3 className="text-xl font-bold mb-2">Respect</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>
                We treat every customer with dignity and respect. Your financial situation does not define you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
            <div>
              <span className="block text-4xl font-bold mb-2" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>$50M+</span>
              <span style={{ color: 'var(--color-text-muted)' }}>Funded to Date</span>
            </div>
            <div>
              <span className="block text-4xl font-bold mb-2" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>100K+</span>
              <span style={{ color: 'var(--color-text-muted)' }}>Happy Customers</span>
            </div>
            <div>
              <span className="block text-4xl font-bold mb-2" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>4 States</span>
              <span style={{ color: 'var(--color-text-muted)' }}>Serving Nationwide</span>
            </div>
            <div>
              <span className="block text-4xl font-bold mb-2" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>4.8/5</span>
              <span style={{ color: 'var(--color-text-muted)' }}>Customer Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Ready to Work With Us?</h2>
          <p className="text-lg mb-8" style={{ color: 'var(--color-text-muted)' }}>
            Apply online in minutes and experience the {businessInfo.name} difference.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/apply" className="btn btn-primary btn-lg">Apply Now</Link>
            <Link href="/contact" className="btn btn-secondary btn-lg">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
