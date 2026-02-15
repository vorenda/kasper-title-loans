import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { businessInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Kasper Title Loans. Learn how we collect, use, and protect your personal information.',
}

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
  ]

  const lastUpdated = 'February 15, 2026'

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Privacy Policy</h1>
            <p className="mb-8" style={{ color: 'var(--color-text-muted)' }}>Last Updated: {lastUpdated}</p>

            <div className="prose prose-lg space-y-6" style={{ color: 'var(--color-text)' }}>
              <section>
                <h2 className="text-2xl font-bold mb-4">Introduction</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  {businessInfo.name} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }} className="mb-4">
                  We may collect personal information that you voluntarily provide to us when you:
                </p>
                <ul className="list-disc pl-6 space-y-2" style={{ color: 'var(--color-text-muted)' }}>
                  <li>Fill out an application form</li>
                  <li>Contact us via phone, email, or in person</li>
                  <li>Visit one of our locations</li>
                  <li>Subscribe to our communications</li>
                </ul>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }} className="mt-4">
                  This information may include your name, address, phone number, email address, Social Security number, driver&apos;s license information, employment information, income information, and vehicle information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">How We Use Your Information</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }} className="mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 space-y-2" style={{ color: 'var(--color-text-muted)' }}>
                  <li>Process your loan application</li>
                  <li>Verify your identity and eligibility</li>
                  <li>Communicate with you about your loan</li>
                  <li>Comply with legal and regulatory requirements</li>
                  <li>Improve our products and services</li>
                  <li>Protect against fraud and unauthorized transactions</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Information Sharing</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  We may share your information with third parties who assist us in operating our business, such as credit bureaus, payment processors, and service providers. We do not sell your personal information to third parties for marketing purposes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Data Security</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  Depending on your location, you may have certain rights regarding your personal information, including the right to access, correct, or delete your data. California residents have additional rights under the CCPA.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  If you have questions about this Privacy Policy, please contact us at:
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
