import Link from 'next/link'

interface Service {
  name: string
  slug: string
}

interface State {
  name: string
  slug: string
}

interface FooterProps {
  services: Service[]
  states: State[]
  businessName: string
  phone?: string
  email?: string
}

export function Footer({ services, states, businessName, phone, email }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer style={{ background: 'var(--color-primary-dark)', paddingTop: 'var(--space-16)', paddingBottom: 'var(--space-8)' }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="max-w-xs">
            <Link href="/" className="text-xl font-bold block mb-4" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>
              {businessName.split(' ')[0]} <span style={{ color: 'var(--color-accent)' }}>{businessName.split(' ').slice(1).join(' ')}</span>
            </Link>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
              Fast, fair, and transparent title loans when you need them most. We are here to help you get back on track.
            </p>
            {phone && <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }} className="mt-2">Phone: <a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} style={{ color: 'var(--color-accent)' }}>{phone}</a></p>}
            {email && <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>Email: <a href={`mailto:${email}`} style={{ color: 'var(--color-accent)' }}>{email}</a></p>}
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}>Services</h4>
            <ul className="space-y-2">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="hover:text-[var(--color-accent)]" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}>Locations</h4>
            <ul className="space-y-2">
              {states.slice(0, 6).map((state) => (
                <li key={state.slug}>
                  <Link href={`/locations/${state.slug}`} className="hover:text-[var(--color-accent)]" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                    {state.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/locations" className="hover:text-[var(--color-accent)]" style={{ color: 'var(--color-accent)', fontSize: 'var(--text-sm)' }}>
                  All Locations &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}>Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-[var(--color-accent)]" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--color-accent)]" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>Contact</Link></li>
              <li><Link href="/apply" className="hover:text-[var(--color-accent)]" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>Apply Now</Link></li>
              <li><Link href="/sda" className="hover:text-[var(--color-accent)]" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>Check If You Qualify</Link></li>
            </ul>
          </div>
        </div>

        {/* YMYL Disclaimers */}
        <div className="disclaimer-box">
          <p><strong style={{ color: 'var(--color-warning)' }}>APR Disclosure:</strong> The Annual Percentage Rate (APR) for title loans varies by state and ranges from 36% to 299%. Actual rate depends on credit profile, loan amount, and term. Title loans should be used for short-term financial needs only, not as a long-term solution. Customers with credit difficulties should seek credit counseling.</p>
        </div>

        <div className="disclaimer-box">
          <p><strong style={{ color: 'var(--color-warning)' }}>Important:</strong> {businessName} is a licensed lender. All loans are subject to state regulations and approval. Failure to repay your loan may result in collection activity and/or repossession of your vehicle. Please borrow responsibly.</p>
        </div>

        {/* Legal Links */}
        <div className="pt-8 mt-8" style={{ borderTop: '1px solid var(--color-border)' }}>
          <div className="flex flex-wrap justify-center gap-4 text-sm mb-4" style={{ color: 'var(--color-text-muted)' }}>
            <Link href="/privacy-policy" className="hover:text-[var(--color-accent)]">Privacy Policy</Link>
            <span>|</span>
            <Link href="/terms" className="hover:text-[var(--color-accent)]">Terms of Service</Link>
            <span>|</span>
            <Link href="/e-consent" className="hover:text-[var(--color-accent)]">E-Consent</Link>
            <span>|</span>
            <Link href="/ccpa" className="hover:text-[var(--color-accent)]">Your Privacy Rights (CCPA)</Link>
          </div>
          <p className="text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
            &copy; {currentYear} {businessName}. All rights reserved. NMLS# XXXXXX
          </p>
        </div>
      </div>
    </footer>
  )
}
