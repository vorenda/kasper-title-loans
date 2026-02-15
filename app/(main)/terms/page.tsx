import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { businessInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Kasper Title Loans. Read our terms and conditions for using our website and services.',
}

export default function TermsPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Terms of Service', href: '/terms' },
  ]

  const lastUpdated = 'February 15, 2026'

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Terms of Service</h1>
            <p className="mb-8" style={{ color: 'var(--color-text-muted)' }}>Last Updated: {lastUpdated}</p>

            <div className="prose prose-lg space-y-6" style={{ color: 'var(--color-text)' }}>
              <section>
                <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  By accessing or using the {businessInfo.name} website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Eligibility</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  To use our services, you must be at least 18 years old (or 19 in some states), own a vehicle with a clear title in your name, and have valid identification. You must not be an active-duty military service member or dependent, as title loans are prohibited under the Military Lending Act.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Loan Terms</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  Title loan terms, including interest rates, fees, and repayment schedules, vary by state and individual circumstances. All terms will be clearly disclosed before you sign any loan agreement. You are responsible for reading and understanding all loan documents before signing.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Repayment</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  You agree to repay your loan according to the terms specified in your loan agreement. Failure to make timely payments may result in additional fees, collection activity, and/or repossession of your vehicle.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Website Use</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  You agree to use our website only for lawful purposes. You may not use our website to transmit any harmful or illegal content, attempt to gain unauthorized access to our systems, or interfere with the operation of our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Disclaimer</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  Title loans are high-cost loans intended for short-term financial needs. They should not be used as a long-term financial solution. Please consider all alternatives before taking out a title loan.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  To the maximum extent permitted by law, {businessInfo.name} shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Changes to Terms</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  We reserve the right to modify these Terms of Service at any time. Changes will be effective when posted on this page. Your continued use of our services after any changes indicates your acceptance of the new terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  If you have questions about these Terms of Service, please contact us at:
                </p>
                <p style={{ color: 'var(--color-text-muted)' }} className="mt-2">
                  {businessInfo.name}<br />
                  Email: {businessInfo.email}<br />
                  Phone: {businessInfo.phone}
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
