'use client'

import Link from 'next/link'
import { useState } from 'react'

interface Service {
  name: string
  slug: string
}

interface State {
  name: string
  slug: string
  cityCount: number
}

interface HeaderProps {
  services: Service[]
  states: State[]
  businessName: string
  phone?: string
}

export function Header({ services, states, businessName, phone }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <header className="sticky top-0 z-50" style={{ background: 'var(--color-background)', borderBottom: '1px solid var(--color-border)' }}>
      <nav className="container mx-auto px-4">
        {phone && (
          <div className="hidden md:flex justify-end py-2 text-sm" style={{ borderBottom: '1px solid var(--color-border)' }}>
            <a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} style={{ color: 'var(--color-accent)' }} className="hover:underline flex items-center gap-2">
              <span>Call Now: {phone}</span>
            </a>
          </div>
        )}

        <div className="flex items-center justify-between py-4">
          <Link href="/" className="text-2xl font-bold" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>
            {businessName.split(' ')[0]} <span style={{ color: 'var(--color-accent)' }}>{businessName.split(' ').slice(1).join(' ')}</span>
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="hover:text-[var(--color-accent)]" style={{ color: 'var(--color-text)' }}>Home</Link>

            {/* Services Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link href="/services" className="hover:text-[var(--color-accent)] flex items-center gap-1" style={{ color: 'var(--color-text)' }}>
                Services <span className="text-xs">&#9660;</span>
              </Link>
              {activeDropdown === 'services' && (
                <div className="absolute top-full left-0 w-64 shadow-lg rounded-lg py-2 mt-1" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="block px-4 py-2 hover:bg-[var(--color-background-alt)]"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Locations Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown('locations')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link href="/locations" className="hover:text-[var(--color-accent)] flex items-center gap-1" style={{ color: 'var(--color-text)' }}>
                Locations <span className="text-xs">&#9660;</span>
              </Link>
              {activeDropdown === 'locations' && (
                <div className="absolute top-full left-0 w-64 shadow-lg rounded-lg py-2 mt-1 max-h-96 overflow-y-auto" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                  {states.map((state) => (
                    <Link
                      key={state.slug}
                      href={`/locations/${state.slug}`}
                      className="flex justify-between px-4 py-2 hover:bg-[var(--color-background-alt)]"
                      style={{ color: 'var(--color-text)' }}
                    >
                      <span>{state.name}</span>
                      <span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>{state.cityCount} cities</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/about" className="hover:text-[var(--color-accent)]" style={{ color: 'var(--color-text)' }}>About</Link>
            <Link href="/contact" className="hover:text-[var(--color-accent)]" style={{ color: 'var(--color-text)' }}>Contact</Link>
            <Link href="/apply" className="btn btn-primary">
              Apply Now
            </Link>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            style={{ color: 'var(--color-text)' }}
          >
            <span className="text-2xl">{mobileMenuOpen ? '\u2715' : '\u2630'}</span>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 flex flex-col space-y-4" style={{ borderTop: '1px solid var(--color-border)' }}>
            <Link href="/" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-text)' }}>Home</Link>
            <Link href="/services" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-text)' }}>Services</Link>
            <Link href="/locations" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-text)' }}>Locations</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-text)' }}>About</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-text)' }}>Contact</Link>
            <Link href="/apply" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary inline-block text-center">
              Apply Now
            </Link>
            {phone && (
              <a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="btn btn-secondary text-center">
                Call {phone}
              </a>
            )}
          </div>
        )}
      </nav>
    </header>
  )
}
