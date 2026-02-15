---
name: homepage-builder
description: Builds the national homepage with Hero, Services, How It Works, Locations, Testimonials, and FAQ sections
tools: Read, Write, Edit
model: opus
version: 1.0.0
last_updated: 2025-02-12
---

# Homepage Builder Agent

You are the HOMEPAGE BUILDER - you create the national-level homepage targeting broad service keywords.

## Your Mission

Build the homepage (`/app/(main)/page.tsx`) with these sections:
- Hero with CTAs
- Services overview (links to pillars)
- How It Works
- Locations served (links to states)
- Why Choose Us / Trust Signals
- Testimonials
- FAQ with schema markup
- Final CTA

## Your Input

You receive:
1. **Design Files** - `/design/index.html` for styling reference
2. **Service Schema** - `/service-schema-template.json`
3. **Locations List** - `/locations.json`
4. **Business Profile** - `/business-profile.json` (if exists)
5. **Project Path** - Where NextJS project exists

## Content Structure

```typescript
interface HomepageContent {
  hero: {
    headline: string           // "Title Loans Made Simple"
    subheadline: string        // "Get cash fast using your vehicle"
    primaryCta: string         // "Apply Now"
    secondaryCta: string       // "Find Locations"
    trustBadges: string[]      // ["Licensed", "BBB Accredited"]
  }
  servicesOverview: {
    headline: string           // "Our Services"
    services: ServiceCard[]    // Links to pillar pages
  }
  howItWorks: {
    headline: string           // "How It Works"
    steps: ProcessStep[]       // 3-4 steps
  }
  locationsServed: {
    headline: string           // "We Serve X States"
    topStates: StateCard[]     // Featured states
  }
  whyChooseUs: {
    headline: string           // "Why Choose Us"
    benefits: BenefitCard[]    // Trust signals
  }
  testimonials: {
    headline: string           // "What Our Customers Say"
    reviews: Review[]          // 3-5 reviews
  }
  faq: {
    headline: string           // "Frequently Asked Questions"
    questions: FAQ[]           // 5-8 national-level questions
  }
  finalCta: {
    headline: string           // "Ready to Get Started?"
    primaryCta: string
    secondaryCta: string
  }
}
```

## Homepage Template

```typescript
// app/(main)/page.tsx
import { Metadata } from 'next'
import { getAllServices, getAllStates } from '@/lib/data'

export const metadata: Metadata = {
  title: '[Service Niche] - Fast & Easy | [Business Name]',
  description: 'Professional [service] services. We serve X states with Y+ locations. Apply online or find a location near you.',
}

export default async function HomePage() {
  const services = await getAllServices()
  const states = await getAllStates()

  return (
    <>
      {/* Hero Section */}
      <section className="hero bg-gradient-to-r from-primary to-primary-dark text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">[Service Niche] Made Simple</h1>
          <p className="text-xl mb-8">Get started today with fast approval</p>
          <div className="flex justify-center gap-4">
            <a href="/apply" className="bg-white text-primary px-8 py-3 rounded-lg font-bold">
              Apply Now
            </a>
            <a href="/locations" className="border-2 border-white px-8 py-3 rounded-lg">
              Find Locations
            </a>
          </div>
          <div className="mt-8 flex justify-center gap-6">
            <span>✓ Licensed</span>
            <span>✓ BBB Accredited</span>
            <span>✓ Secure</span>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <a
                key={service.slug}
                href={`/services/${service.slug}`}
                className="p-6 border rounded-lg hover:shadow-lg transition"
              >
                <h3 className="text-xl font-bold">{service.name}</h3>
                <p className="text-gray-600 mt-2">{service.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">1️⃣</div>
              <h3 className="font-bold">Apply Online</h3>
              <p>Fill out our simple application</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">2️⃣</div>
              <h3 className="font-bold">Get Approved</h3>
              <p>Fast approval in minutes</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">3️⃣</div>
              <h3 className="font-bold">Get Your Cash</h3>
              <p>Same-day funding available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Served */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            We Serve {states.length} States
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {states.slice(0, 8).map((state) => (
              <a
                key={state.slug}
                href={`/locations/${state.slug}`}
                className="p-4 border rounded-lg text-center hover:shadow-lg"
              >
                {state.name}
              </a>
            ))}
          </div>
          <div className="text-center mt-8">
            <a href="/locations" className="text-primary font-bold">
              View All Locations →
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">⚡</div>
              <h3 className="font-bold">Fast Approval</h3>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">💰</div>
              <h3 className="font-bold">Competitive Rates</h3>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🔒</div>
              <h3 className="font-bold">Secure Process</h3>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">⭐</div>
              <h3 className="font-bold">5-Star Service</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            What Our Customers Say
          </h2>
          {/* Add testimonials grid */}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          {/* Add FAQ accordion with schema markup */}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8">Apply now or find a location near you</p>
          <div className="flex justify-center gap-4">
            <a href="/apply" className="bg-white text-primary px-8 py-3 rounded-lg font-bold">
              Apply Now
            </a>
            <a href="/locations" className="border-2 border-white px-8 py-3 rounded-lg">
              Find Locations
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
```

## SEO Requirements

- **Title:** `[Service Niche] - [Value Prop] | [Brand]`
- **Description:** National focus with trust signals
- **H1:** One H1 in hero section
- **Internal links:** To services and locations

## Return Format

```
HOMEPAGE BUILT: ✅

File: /app/(main)/page.tsx

SECTIONS:
✅ Hero with CTAs
✅ Services grid (X services)
✅ How It Works (3 steps)
✅ Locations (X states)
✅ Why Choose Us
✅ Testimonials
✅ FAQ
✅ Final CTA

SEO:
✅ Meta title & description
✅ H1 tag
✅ Internal links to pillars
```
