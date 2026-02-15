import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { services, states, businessInfo } from '@/lib/data'

// Import pillar page data
import pillarData from '@/service-pillar-schema.json'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const pillar = pillarData.pillarPages.find((p: { slug: string }) => p.slug === slug)

  if (!pillar) {
    return { title: 'Service Not Found' }
  }

  return {
    title: pillar.seo.title,
    description: pillar.seo.metaDescription,
    alternates: {
      canonical: pillar.seo.canonicalUrl,
    },
  }
}

export default async function ServicePillarPage({ params }: Props) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  const pillar = pillarData.pillarPages.find((p: { slug: string }) => p.slug === slug)

  if (!service || !pillar) {
    notFound()
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: service.name, href: `/services/${service.slug}` },
  ]

  // Schema markup for FinancialService
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": `${businessInfo.name} - ${service.name}`,
    "description": pillar.seo.metaDescription,
    "serviceType": pillar.schema?.serviceType || service.name,
    "provider": {
      "@type": "FinancialService",
      "name": businessInfo.name,
      "telephone": businessInfo.phone,
    },
    "areaServed": states.map(s => ({
      "@type": "State",
      "name": s.name
    }))
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <Breadcrumbs items={breadcrumbs} />

      {/* Hero */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            {pillar.hero.h1}
          </h1>
          <p className="text-xl max-w-2xl mx-auto mb-8" style={{ color: 'var(--color-text-muted)' }}>
            {pillar.hero.subheadline}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href={pillar.hero.ctaUrl} className="btn btn-primary btn-lg">
              {pillar.hero.ctaText}
            </Link>
            <Link href="/locations" className="btn btn-secondary btn-lg">
              Find a Location
            </Link>
          </div>
        </div>
      </section>

      {/* What Is Section */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              {pillar.content.whatIs.heading}
            </h2>
            <div className="prose prose-lg" style={{ color: 'var(--color-text)' }}>
              {pillar.content.whatIs.content.split('\n\n').map((paragraph: string, i: number) => (
                <p key={i} className="mb-4" style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section section-alt">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ fontFamily: 'var(--font-display)' }}>
            {pillar.content.howItWorks.heading}
          </h2>
          <div className="max-w-4xl mx-auto">
            {pillar.content.howItWorks.steps.map((step: { step: number; title: string; description: string }) => (
              <div key={step.step} className="flex gap-6 mb-8">
                <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold" style={{ background: 'var(--color-accent)', color: 'var(--color-text-on-accent)', fontFamily: 'var(--font-display)' }}>
                  {step.step}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p style={{ color: 'var(--color-text-muted)' }}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements & Benefits */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Requirements */}
            <div className="card">
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                {pillar.content.requirements.heading}
              </h3>
              <ul className="space-y-3">
                {pillar.content.requirements.items.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <span style={{ color: 'var(--color-success)' }}>&#10003;</span>
                    <span style={{ color: 'var(--color-text-muted)' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="card">
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                {pillar.content.benefits.heading}
              </h3>
              <ul className="space-y-3">
                {pillar.content.benefits.items.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <span style={{ color: 'var(--color-accent)' }}>&#9733;</span>
                    <span style={{ color: 'var(--color-text-muted)' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Important Considerations */}
      {pillar.content.considerations && (
        <section className="section section-alt">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="disclaimer-box">
                <h3 className="font-bold mb-4" style={{ color: 'var(--color-warning)' }}>
                  {pillar.content.considerations.heading}
                </h3>
                <ul className="space-y-2">
                  {pillar.content.considerations.items.map((item: string, i: number) => (
                    <li key={i} style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                      &bull; {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ fontFamily: 'var(--font-display)' }}>
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {pillar.faq.map((item: { question: string; answer: string }, i: number) => (
              <div key={i} className="card">
                <h3 className="font-bold mb-2" style={{ color: 'var(--color-text)' }}>{item.question}</h3>
                <p style={{ color: 'var(--color-text-muted)' }}>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="section section-alt">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Find {service.name} Near You
          </h2>
          <p className="text-lg mb-8" style={{ color: 'var(--color-text-muted)' }}>
            We serve customers across multiple states. Find a location near you.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-8">
            {states.map((state) => (
              <Link key={state.slug} href={`/locations/${state.slug}`} className="card text-center hover:border-[var(--color-accent)]">
                <span className="font-bold">{state.name}</span>
              </Link>
            ))}
          </div>
          <Link href="/locations" className="btn btn-secondary">View All Locations</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {pillar.ctaSection.heading}
          </h2>
          <p className="text-lg mb-8" style={{ color: 'var(--color-text-muted)' }}>
            {pillar.ctaSection.subheading}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href={pillar.ctaSection.primaryCtaUrl} className="btn btn-primary btn-lg">
              {pillar.ctaSection.primaryCta}
            </Link>
            <Link href={pillar.ctaSection.secondaryCtaUrl || '/locations'} className="btn btn-secondary btn-lg">
              {pillar.ctaSection.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      {/* Disclaimers */}
      <section className="py-8" style={{ background: 'var(--color-background-alt)' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {pillar.disclaimers.map((disclaimer: string, i: number) => (
              <p key={i} className="text-xs mb-2" style={{ color: 'var(--color-text-muted)' }}>
                {disclaimer}
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
