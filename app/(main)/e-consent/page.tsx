import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { businessInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: 'E-Consent',
  description: 'Electronic Consent Agreement for Kasper Title Loans. Consent to receive electronic communications and documents.',
}

export default function EConsentPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'E-Consent', href: '/e-consent' },
  ]

  const lastUpdated = 'February 15, 2026'

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Electronic Consent Agreement</h1>
            <p className="mb-8" style={{ color: 'var(--color-text-muted)' }}>Last Updated: {lastUpdated}</p>

            <div className="prose prose-lg space-y-6" style={{ color: 'var(--color-text)' }}>
              <section>
                <h2 className="text-2xl font-bold mb-4">Consent to Electronic Communications</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  By using the {businessInfo.name} website and services, you consent to receive all communications, agreements, documents, notices, and disclosures electronically (collectively, &quot;Communications&quot;) that we provide in connection with your loan application and any resulting loan.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Scope of Consent</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }} className="mb-4">
                  Your consent applies to all Communications related to:
                </p>
                <ul className="list-disc pl-6 space-y-2" style={{ color: 'var(--color-text-muted)' }}>
                  <li>Loan applications and pre-qualification</li>
                  <li>Loan agreements and disclosures</li>
                  <li>Privacy notices and policies</li>
                  <li>Account statements and payment reminders</li>
                  <li>Legal notices and regulatory disclosures</li>
                  <li>Marketing communications (if you opt in)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Hardware and Software Requirements</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }} className="mb-4">
                  To receive electronic Communications, you will need:
                </p>
                <ul className="list-disc pl-6 space-y-2" style={{ color: 'var(--color-text-muted)' }}>
                  <li>A device with internet access</li>
                  <li>A current web browser (Chrome, Firefox, Safari, Edge)</li>
                  <li>A valid email address</li>
                  <li>Software to view PDF documents (Adobe Reader or equivalent)</li>
                  <li>Sufficient storage space to save or print documents</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">How to Withdraw Consent</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  You have the right to withdraw your consent to receive electronic Communications at any time. To withdraw consent, contact us at {businessInfo.email} or call {businessInfo.phone}. Please note that withdrawing consent may delay loan processing and may require you to receive paper documents.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Requesting Paper Copies</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  You may request paper copies of any electronic Communications by contacting us. There may be a fee for paper copies, which will be disclosed at the time of request.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Updating Contact Information</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  You agree to keep your email address and other contact information current. You can update your information by contacting us at {businessInfo.email} or {businessInfo.phone}.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Federal and State Law</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  This E-Consent Agreement complies with the Electronic Signatures in Global and National Commerce Act (E-SIGN Act), the Uniform Electronic Transactions Act (UETA), and applicable state laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  If you have questions about this E-Consent Agreement, please contact us at:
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
