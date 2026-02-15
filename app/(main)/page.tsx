import Link from 'next/link'
import type { Metadata } from 'next'
import { services, states, businessInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Kasper Title Loans | Fast Cash Using Your Vehicle Title',
  description: 'Get quick cash with Kasper Title Loans. Use your vehicle title as collateral for same-day approval. Licensed, insured, and trusted by thousands.',
}

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold mb-6" style={{ background: 'var(--color-accent)', color: 'var(--color-text-on-accent)' }}>
              Same-Day Approval
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>
              Get <span style={{ color: 'var(--color-accent)' }}>Fast Cash</span> with Your Vehicle Title
            </h1>
            <p className="text-xl mb-8" style={{ color: 'var(--color-text-muted)' }}>
              Turn your car into cash today. Keep driving while you pay. Licensed, trusted, and here when you need us most.
            </p>

            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Online Now
              </Link>
              <Link href={`tel:${businessInfo.phone.replace(/[^0-9+]/g, '')}`} className="btn btn-secondary btn-lg">
                Call {businessInfo.phone}
              </Link>
            </div>

            <div className="trust-badges">
              <div className="badge badge-success">&#10003; State Licensed</div>
              <div className="badge badge-success">&#10003; BBB Accredited</div>
              <div className="badge badge-success">&#10003; 100,000+ Customers</div>
              <div className="badge badge-success">&#10003; Same-Day Funding</div>
            </div>

            <div className="flex justify-center gap-12 pt-8 mt-8" style={{ borderTop: '1px solid var(--color-border)' }}>
              <div className="text-center">
                <span className="block text-4xl font-bold" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>$50M+</span>
                <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Funded to Date</span>
              </div>
              <div className="text-center">
                <span className="block text-4xl font-bold" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>15 min</span>
                <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Average Approval</span>
              </div>
              <div className="text-center">
                <span className="block text-4xl font-bold" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>4.8/5</span>
                <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Customer Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section section-alt">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>How Title Loans Work</h2>
            <p style={{ color: 'var(--color-text-muted)' }}>Get the cash you need in four simple steps. No credit check required, and you keep driving your car.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Apply Online', desc: 'Fill out our simple online form in under 5 minutes. No obligation, no commitment.' },
              { step: 2, title: 'Get Approved', desc: 'Receive your approval within 15 minutes. We look at your vehicle\'s value, not your credit.' },
              { step: 3, title: 'Sign & Fund', desc: 'Complete paperwork online or in person. Get your cash the same day.' },
              { step: 4, title: 'Keep Driving', desc: 'You keep your car and drive as usual while making easy monthly payments.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4" style={{ background: 'var(--color-accent)', color: 'var(--color-text-on-accent)', fontFamily: 'var(--font-display)' }}>
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Our Title Loan Services</h2>
            <p style={{ color: 'var(--color-text-muted)' }}>Flexible financing options designed to fit your needs. Fast, fair, and transparent.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="card block hover:border-[var(--color-accent)]">
                <div className="w-16 h-16 rounded-lg flex items-center justify-center text-2xl mb-4" style={{ background: 'var(--color-accent)' }}>
                  {service.icon === 'car' && '🚗'}
                  {service.icon === 'auto' && '🚙'}
                  {service.icon === 'online' && '💻'}
                  {service.icon === 'fast' && '⚡'}
                  {service.icon === 'refinance' && '📈'}
                  {service.icon === 'motorcycle' && '🏍'}
                  {service.icon === 'credit' && '✅'}
                  {service.icon === 'pawn' && '🏦'}
                </div>
                <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }} className="mb-4">
                  Get fast cash using your {service.name.toLowerCase().includes('motorcycle') ? 'motorcycle' : 'vehicle'} as collateral.
                </p>
                <span style={{ color: 'var(--color-accent)' }} className="font-semibold">Learn More &rarr;</span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/services" className="btn btn-secondary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="section section-alt">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Serving Communities Nationwide</h2>
            <p style={{ color: 'var(--color-text-muted)' }}>Find Kasper Title Loans near you. We have locations across multiple states.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {states.map((state) => (
              <Link key={state.slug} href={`/locations/${state.slug}`} className="card text-center hover:border-[var(--color-accent)]">
                <h3 className="text-lg font-bold mb-1">{state.name}</h3>
                <span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>{state.cityCount}+ Cities</span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/locations" className="btn btn-secondary">View All Locations</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>What Our Customers Say</h2>
            <p style={{ color: 'var(--color-text-muted)' }}>Real stories from real people who trusted Kasper Title Loans when they needed help most.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'John D.', location: 'Dallas, TX', text: 'I needed cash fast for an emergency repair. Kasper approved me in 20 minutes and I had the money the same day. Lifesaver!' },
              { name: 'Maria R.', location: 'Phoenix, AZ', text: 'The whole process was so easy. The staff explained everything clearly and there were no hidden fees. Highly recommend!' },
              { name: 'Robert J.', location: 'Houston, TX', text: 'Other places turned me down because of my credit. Kasper looked at my truck\'s value and got me approved. Thank you!' },
            ].map((testimonial, i) => (
              <div key={i} className="card">
                <div className="stars mb-2">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <blockquote className="text-lg italic mb-4" style={{ color: 'var(--color-text)' }}>
                  &ldquo;{testimonial.text}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold" style={{ background: 'var(--color-accent)', color: 'var(--color-text-on-accent)' }}>
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <span className="block font-semibold">{testimonial.name}</span>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>{testimonial.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
            Apply online in minutes and get the cash you need today. No obligation, no credit check required.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/apply" className="btn btn-primary btn-lg">Apply Online Now</Link>
            <Link href={`tel:${businessInfo.phone.replace(/[^0-9+]/g, '')}`} className="btn btn-secondary btn-lg">Call {businessInfo.phone}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
