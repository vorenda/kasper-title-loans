import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { businessInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: 'California Privacy Rights (CCPA)',
  description: 'California Consumer Privacy Act Notice for Kasper Title Loans. Learn about your privacy rights under the CCPA.',
}

export default function CCPAPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'CCPA Notice', href: '/ccpa' },
  ]

  const lastUpdated = 'February 15, 2026'

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>California Privacy Rights</h1>
            <h2 className="text-xl mb-4" style={{ color: 'var(--color-accent)' }}>CCPA Notice at Collection</h2>
            <p className="mb-8" style={{ color: 'var(--color-text-muted)' }}>Last Updated: {lastUpdated}</p>

            <div className="prose prose-lg space-y-6" style={{ color: 'var(--color-text)' }}>
              <section>
                <h2 className="text-2xl font-bold mb-4">Your Rights Under the CCPA</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  If you are a California resident, you have specific rights regarding your personal information under the California Consumer Privacy Act (CCPA) and the California Privacy Rights Act (CPRA).
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Right to Know</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  You have the right to request that we disclose what personal information we collect, use, disclose, and sell about you. This includes:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4" style={{ color: 'var(--color-text-muted)' }}>
                  <li>The categories of personal information collected</li>
                  <li>The sources from which information is collected</li>
                  <li>The business or commercial purpose for collecting or selling information</li>
                  <li>The categories of third parties with whom we share information</li>
                  <li>The specific pieces of personal information we have collected about you</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Right to Delete</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  You have the right to request deletion of your personal information, subject to certain exceptions. We may retain information necessary to complete a transaction, detect security incidents, comply with legal obligations, or for other legitimate business purposes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Right to Correct</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  You have the right to request correction of inaccurate personal information that we maintain about you.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Right to Opt-Out of Sale</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  You have the right to opt out of the sale of your personal information. {businessInfo.name} does not sell personal information to third parties for monetary consideration.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Right to Non-Discrimination</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  We will not discriminate against you for exercising any of your CCPA rights. We will not deny goods or services, charge different prices, or provide a different level of quality because you exercised your privacy rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Categories of Information We Collect</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }} className="mb-4">
                  We may collect the following categories of personal information:
                </p>
                <ul className="list-disc pl-6 space-y-2" style={{ color: 'var(--color-text-muted)' }}>
                  <li>Identifiers (name, address, email, phone number, SSN, driver&apos;s license)</li>
                  <li>Financial information (income, employment, bank account information)</li>
                  <li>Commercial information (transaction history, products purchased)</li>
                  <li>Internet activity (browsing history, search history on our site)</li>
                  <li>Geolocation data</li>
                  <li>Professional or employment information</li>
                  <li>Inferences drawn from the above categories</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">How to Exercise Your Rights</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  To exercise your CCPA rights, you may submit a request by:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4" style={{ color: 'var(--color-text-muted)' }}>
                  <li>Calling us at {businessInfo.phone}</li>
                  <li>Emailing us at {businessInfo.email}</li>
                  <li>Submitting a request through our website</li>
                </ul>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }} className="mt-4">
                  We will verify your identity before processing your request. You may designate an authorized agent to make a request on your behalf.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Response Timing</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  We will respond to verifiable consumer requests within 45 days. If we need more time (up to an additional 45 days), we will inform you of the reason and extension period in writing.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  If you have questions about your California privacy rights, please contact us at:
                </p>
                <p style={{ color: 'var(--color-text-muted)' }} className="mt-2">
                  {businessInfo.name}<br />
                  Email: {businessInfo.email}<br />
                  Phone: {businessInfo.phone}
                </p>
              </section>

              <div className="mt-8 pt-8" style={{ borderTop: '1px solid var(--color-border)' }}>
                <p style={{ color: 'var(--color-text-muted)' }}>
                  For more information about our privacy practices, please see our <Link href="/privacy-policy" style={{ color: 'var(--color-accent)' }}>Privacy Policy</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
