import type { Metadata } from 'next'
import Link from 'next/link'
import { businessInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Apply for a Title Loan',
  description: 'Apply for a title loan with Kasper Title Loans. Fast approval, same-day funding, and competitive rates. Get started in minutes.',
}

export default function ApplyPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Apply for a <span style={{ color: 'var(--color-accent)' }}>Title Loan</span>
            </h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Complete the form below to get started. Most applications are approved within 15 minutes.
            </p>
          </div>

          {/* Trust Badges */}
          <div className="trust-badges mb-8 justify-center">
            <div className="badge badge-success">&#10003; Same-Day Funding</div>
            <div className="badge badge-success">&#10003; No Credit Check</div>
            <div className="badge badge-success">&#10003; Keep Your Car</div>
          </div>

          {/* Application Form */}
          <div className="card">
            <form className="space-y-6">
              {/* Personal Information */}
              <div>
                <h2 className="text-xl font-bold mb-4">Personal Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                      placeholder="(555) 555-5555"
                    />
                  </div>
                </div>
              </div>

              {/* Vehicle Information */}
              <div>
                <h2 className="text-xl font-bold mb-4">Vehicle Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Vehicle Year *</label>
                    <select
                      required
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                    >
                      <option value="">Select Year</option>
                      {Array.from({ length: 25 }, (_, i) => 2026 - i).map((year) => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Make *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                      placeholder="Toyota"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Model *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                      placeholder="Camry"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium mb-2">Estimated Mileage</label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 rounded-lg"
                    style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                    placeholder="50000"
                  />
                </div>
              </div>

              {/* Loan Information */}
              <div>
                <h2 className="text-xl font-bold mb-4">Loan Information</h2>
                <div>
                  <label className="block text-sm font-medium mb-2">How much do you need? *</label>
                  <select
                    required
                    className="w-full px-4 py-3 rounded-lg"
                    style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                  >
                    <option value="">Select Amount</option>
                    <option value="500-1000">$500 - $1,000</option>
                    <option value="1000-2500">$1,000 - $2,500</option>
                    <option value="2500-5000">$2,500 - $5,000</option>
                    <option value="5000-10000">$5,000 - $10,000</option>
                    <option value="10000+">$10,000+</option>
                  </select>
                </div>
              </div>

              {/* Consent */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    required
                    className="mt-1"
                    style={{ accentColor: 'var(--color-accent)' }}
                  />
                  <label className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    I agree to the <Link href="/terms" style={{ color: 'var(--color-accent)' }}>Terms of Service</Link>, <Link href="/privacy-policy" style={{ color: 'var(--color-accent)' }}>Privacy Policy</Link>, and <Link href="/e-consent" style={{ color: 'var(--color-accent)' }}>E-Consent Agreement</Link>. *
                  </label>
                </div>
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1"
                    style={{ accentColor: 'var(--color-accent)' }}
                  />
                  <label className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    I consent to receive marketing communications via email, phone, and SMS. I understand I can opt out at any time.
                  </label>
                </div>
              </div>

              {/* Submit */}
              <button type="submit" className="btn btn-primary btn-lg w-full">
                Submit Application
              </button>

              <p className="text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
                By submitting, you authorize us to verify your information and contact you about your application.
              </p>
            </form>
          </div>

          {/* Disclaimers */}
          <div className="mt-8">
            <div className="disclaimer-box">
              <p>
                <strong style={{ color: 'var(--color-warning)' }}>Important:</strong> Title loans are high-cost loans and should be used for short-term financial needs only. APR varies by state and can range from 36% to 299%. Failure to repay may result in repossession of your vehicle.
              </p>
            </div>
            <div className="disclaimer-box">
              <p>
                <strong style={{ color: 'var(--color-warning)' }}>Military Lending Act Notice:</strong> Active-duty military service members and their dependents are not eligible for title loans under the Military Lending Act (MLA).
              </p>
            </div>
          </div>

          {/* Need Help */}
          <div className="text-center mt-8">
            <p style={{ color: 'var(--color-text-muted)' }}>
              Need help? Call us at{' '}
              <a href={`tel:${businessInfo.phone.replace(/[^0-9+]/g, '')}`} style={{ color: 'var(--color-accent)' }}>
                {businessInfo.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
