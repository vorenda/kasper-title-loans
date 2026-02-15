import Link from 'next/link'
import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { services } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Title Loan Services',
  description: 'Explore our full range of title loan services including car title loans, same-day funding, bad credit options, motorcycle title loans, and refinancing.',
}

export default function ServicesPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
  ]

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Our Title Loan <span style={{ color: 'var(--color-accent)' }}>Services</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
            We offer a variety of title loan options to meet your financial needs. All with fast approval, competitive rates, and exceptional service.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="card block hover:border-[var(--color-accent)] group">
                <div className="w-20 h-20 rounded-xl flex items-center justify-center text-3xl mb-6" style={{ background: 'var(--color-accent)' }}>
                  {service.icon === 'car' && '🚗'}
                  {service.icon === 'auto' && '🚙'}
                  {service.icon === 'online' && '💻'}
                  {service.icon === 'fast' && '⚡'}
                  {service.icon === 'refinance' && '📈'}
                  {service.icon === 'motorcycle' && '🏍'}
                  {service.icon === 'credit' && '✅'}
                  {service.icon === 'pawn' && '🏦'}
                </div>
                <h2 className="text-2xl font-bold mb-3">{service.name}</h2>
                <p style={{ color: 'var(--color-text-muted)' }} className="mb-4">
                  {service.slug === 'car-title-loans' && 'Use your car as collateral and get cash today. Borrow $1,000 - $50,000 based on your vehicle\'s value.'}
                  {service.slug === 'auto-title-loans' && 'Quick cash loans secured by your automobile title with flexible repayment terms.'}
                  {service.slug === 'online-title-loans' && 'Apply for a title loan online from the comfort of your home with fast digital approval.'}
                  {service.slug === 'same-day-title-loans' && 'Emergency title loans with funding in as little as 30 minutes for urgent financial needs.'}
                  {service.slug === 'title-loan-refinancing' && 'Refinance your existing title loan for better rates and lower monthly payments.'}
                  {service.slug === 'motorcycle-title-loans' && 'Use your motorcycle title as collateral to secure a quick cash loan.'}
                  {service.slug === 'bad-credit-title-loans' && 'Title loans available regardless of credit history. Approval based on vehicle value and income.'}
                  {service.slug === 'title-pawns' && 'Pawn your vehicle title for immediate cash with flexible redemption options.'}
                </p>
                <span className="font-semibold group-hover:underline" style={{ color: 'var(--color-accent)' }}>
                  Learn More &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-alt">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Not Sure Which Service Is Right for You?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
            Our friendly team is here to help you find the best title loan option for your situation.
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
