import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { states, businessInfo, slugify } from '@/lib/data'
import fs from 'fs'
import path from 'path'

interface CityPageData {
  id: string
  city: string
  slug: string
  state: string
  stateCode: string
  stateSlug: string
  seo: {
    title: string
    metaDescription: string
    canonicalUrl: string
  }
  hero: {
    h1: string
    subheadline: string
    ctaText: string
    ctaUrl: string
  }
  localProof: {
    headline: string
    directions: string
    landmarks: string[]
    highway: string
    exit: string
    hours: Record<string, string>
  }
  nap: {
    name: string
    street: string
    city: string
    state: string
    zip: string
    phone: string
    formattedAddress: string
    coordinates: { latitude: number; longitude: number }
    googleMapsUrl: string
  }
  productLinks: {
    headline: string
    intro: string
    services: Array<{ name: string; slug: string; url: string; description: string }>
  }
  stateCompliance: {
    headline: string
    content: string
    keyPoints: string[]
    regulatoryBody: string
    regulatoryUrl: string
    disclaimer: string
  }
  faq: Array<{ question: string; answer: string }>
  ctaSection: {
    headline: string
    subheadline: string
    primaryCta: { text: string; url: string }
    secondaryCta: { text: string; url: string }
    address: string
  }
  schema: Record<string, unknown>
  breadcrumbs: Array<{ label: string; url: string }>
}

interface Props {
  params: Promise<{ state: string; city: string }>
}

// ISR: Revalidate every 24 hours
export const revalidate = 86400

function getCityData(stateSlug: string, citySlug: string): CityPageData | null {
  const state = states.find(s => s.slug === stateSlug)
  if (!state) return null

  // Construct the filename from state code and city
  const filePath = path.join(process.cwd(), 'city-pages', `${citySlug}-${state.code.toLowerCase()}.json`)

  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(fileContent)
  } catch {
    return null
  }
}

export async function generateStaticParams() {
  const params: { state: string; city: string }[] = []

  for (const state of states) {
    for (const city of state.cities) {
      params.push({
        state: state.slug,
        city: slugify(city),
      })
    }
  }

  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: stateSlug, city: citySlug } = await params
  const cityData = getCityData(stateSlug, citySlug)

  if (!cityData) {
    return { title: 'City Not Found' }
  }

  return {
    title: cityData.seo.title,
    description: cityData.seo.metaDescription,
    alternates: {
      canonical: cityData.seo.canonicalUrl,
    },
  }
}

export default async function CityPage({ params }: Props) {
  const { state: stateSlug, city: citySlug } = await params
  const state = states.find(s => s.slug === stateSlug)
  const cityData = getCityData(stateSlug, citySlug)

  if (!state || !cityData) {
    notFound()
  }

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Locations', href: '/locations' },
    { label: state.name, href: `/locations/${state.slug}` },
    { label: cityData.city, href: `/locations/${state.slug}/${citySlug}` },
  ]

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cityData.schema) }}
      />

      <Breadcrumbs items={breadcrumbItems} />

      {/* Hero */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            {cityData.hero.h1}
          </h1>
          <p className="text-xl max-w-2xl mx-auto mb-8" style={{ color: 'var(--color-text-muted)' }}>
            {cityData.hero.subheadline}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href={cityData.hero.ctaUrl} className="btn btn-primary btn-lg">
              {cityData.hero.ctaText}
            </Link>
            <a href={cityData.nap.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
              Get Directions
            </a>
          </div>

          <div className="trust-badges mt-8">
            <div className="badge badge-success">&#10003; Licensed in {state.name}</div>
            <div className="badge badge-success">&#10003; Same-Day Funding</div>
            <div className="badge badge-success">&#10003; Local Branch</div>
          </div>
        </div>
      </section>

      {/* Location Info */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* NAP Info */}
            <div className="card">
              <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                {cityData.localProof.headline}
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold mb-2" style={{ color: 'var(--color-accent)' }}>Address</h3>
                  <p style={{ color: 'var(--color-text-muted)' }}>{cityData.nap.formattedAddress}</p>
                </div>
                <div>
                  <h3 className="font-bold mb-2" style={{ color: 'var(--color-accent)' }}>Phone</h3>
                  <a href={`tel:${cityData.nap.phone.replace(/[^0-9+]/g, '')}`} className="text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
                    {cityData.nap.phone}
                  </a>
                </div>
                <div>
                  <h3 className="font-bold mb-2" style={{ color: 'var(--color-accent)' }}>Directions</h3>
                  <p style={{ color: 'var(--color-text-muted)' }}>{cityData.localProof.directions}</p>
                </div>
                <div>
                  <h3 className="font-bold mb-2" style={{ color: 'var(--color-accent)' }}>Nearby Landmarks</h3>
                  <ul className="flex flex-wrap gap-2">
                    {cityData.localProof.landmarks.map((landmark, i) => (
                      <li key={i} className="px-3 py-1 rounded-full text-sm" style={{ background: 'var(--color-background-alt)', color: 'var(--color-text-muted)' }}>
                        {landmark}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="card">
              <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Business Hours</h2>
              <div className="space-y-2">
                {Object.entries(cityData.localProof.hours).map(([day, hours]) => (
                  <div key={day} className="flex justify-between py-2" style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <span className="capitalize font-medium">{day}</span>
                    <span style={{ color: hours === 'Closed' ? 'var(--color-error)' : 'var(--color-success)' }}>{hours}</span>
                  </div>
                ))}
              </div>
              <a
                href={cityData.nap.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full mt-6"
              >
                Get Directions on Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="section section-alt">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {cityData.productLinks.headline}
          </h2>
          <p className="text-center mb-8 max-w-2xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
            {cityData.productLinks.intro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {cityData.productLinks.services.map((service) => (
              <Link key={service.slug} href={service.url} className="card block hover:border-[var(--color-accent)]">
                <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                <p style={{ color: 'var(--color-text-muted)' }} className="mb-4">{service.description}</p>
                <span style={{ color: 'var(--color-accent)' }} className="font-semibold">Learn More &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* State Compliance */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              {cityData.stateCompliance.headline}
            </h2>
            <p className="mb-6" style={{ color: 'var(--color-text-muted)' }}>
              {cityData.stateCompliance.content}
            </p>
            <div className="card mb-6">
              <h3 className="font-bold mb-4" style={{ color: 'var(--color-accent)' }}>Key Points for {state.name} Residents:</h3>
              <ul className="space-y-2">
                {cityData.stateCompliance.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span style={{ color: 'var(--color-success)' }}>&#10003;</span>
                    <span style={{ color: 'var(--color-text-muted)' }}>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                Regulatory Body: <a href={cityData.stateCompliance.regulatoryUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent)' }}>{cityData.stateCompliance.regulatoryBody}</a>
              </p>
            </div>
            <div className="disclaimer-box">
              <p>{cityData.stateCompliance.disclaimer}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8" style={{ fontFamily: 'var(--font-display)' }}>
            Frequently Asked Questions - {cityData.city}
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {cityData.faq.map((item, i) => (
              <div key={i} className="card">
                <h3 className="font-bold mb-2">{item.question}</h3>
                <p style={{ color: 'var(--color-text-muted)' }}>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {cityData.ctaSection.headline}
          </h2>
          <p className="text-lg mb-4" style={{ color: 'var(--color-text-muted)' }}>
            {cityData.ctaSection.subheadline}
          </p>
          <p className="mb-8" style={{ color: 'var(--color-text-muted)' }}>
            {cityData.ctaSection.address}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href={cityData.ctaSection.primaryCta.url} className="btn btn-primary btn-lg">
              {cityData.ctaSection.primaryCta.text}
            </Link>
            <a href={cityData.ctaSection.secondaryCta.url} className="btn btn-secondary btn-lg">
              {cityData.ctaSection.secondaryCta.text}
            </a>
          </div>
        </div>
      </section>

      {/* Other Locations in State */}
      <section className="section">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Other {state.name} Locations
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {state.cities.filter(c => slugify(c) !== citySlug).map((city) => (
              <Link key={city} href={`/locations/${state.slug}/${slugify(city)}`} className="card hover:border-[var(--color-accent)] px-6 py-3">
                {city}
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <Link href={`/locations/${state.slug}`} style={{ color: 'var(--color-accent)' }} className="font-semibold">
              View All {state.name} Locations &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
