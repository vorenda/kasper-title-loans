import type { Metadata } from 'next'
import Link from 'next/link'
import { businessInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Check If You Qualify',
  description: 'See if you qualify for a title loan in just 2 minutes. No impact to your credit score. Fast and easy pre-qualification.',
}

export default function SDAPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Check If You <span style={{ color: 'var(--color-accent)' }}>Qualify</span>
            </h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Answer a few quick questions to see if you pre-qualify. Takes less than 2 minutes!
            </p>
          </div>

          {/* Benefits */}
          <div className="trust-badges mb-8 justify-center">
            <div className="badge badge-success">&#10003; No Credit Impact</div>
            <div className="badge badge-success">&#10003; 2-Minute Check</div>
            <div className="badge badge-success">&#10003; Instant Results</div>
          </div>

          {/* Pre-Qualification Form */}
          <div className="card">
            <form className="space-y-6">
              {/* Step 1: Vehicle */}
              <div>
                <h2 className="text-xl font-bold mb-4">Step 1: Your Vehicle</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Do you own your vehicle outright (no loan)?</label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="card cursor-pointer hover:border-[var(--color-accent)] text-center py-4">
                        <input type="radio" name="owns_vehicle" value="yes" className="hidden" />
                        <span className="text-2xl block mb-2">&#10003;</span>
                        <span>Yes, I own it</span>
                      </label>
                      <label className="card cursor-pointer hover:border-[var(--color-accent)] text-center py-4">
                        <input type="radio" name="owns_vehicle" value="no" className="hidden" />
                        <span className="text-2xl block mb-2">&#10007;</span>
                        <span>No, still paying</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">What type of vehicle?</label>
                    <select
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                    >
                      <option value="">Select Type</option>
                      <option value="car">Car</option>
                      <option value="truck">Truck</option>
                      <option value="suv">SUV</option>
                      <option value="van">Van</option>
                      <option value="motorcycle">Motorcycle</option>
                      <option value="rv">RV</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Estimated vehicle value</label>
                    <select
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                    >
                      <option value="">Select Value</option>
                      <option value="1000-3000">$1,000 - $3,000</option>
                      <option value="3000-5000">$3,000 - $5,000</option>
                      <option value="5000-10000">$5,000 - $10,000</option>
                      <option value="10000-20000">$10,000 - $20,000</option>
                      <option value="20000+">$20,000+</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 2: You */}
              <div>
                <h2 className="text-xl font-bold mb-4">Step 2: About You</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">What state do you live in?</label>
                    <select
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                    >
                      <option value="">Select State</option>
                      <option value="CA">California</option>
                      <option value="TX">Texas</option>
                      <option value="WA">Washington</option>
                      <option value="FL">Florida</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Do you have a source of income?</label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="card cursor-pointer hover:border-[var(--color-accent)] text-center py-4">
                        <input type="radio" name="has_income" value="yes" className="hidden" />
                        <span className="text-2xl block mb-2">&#10003;</span>
                        <span>Yes</span>
                      </label>
                      <label className="card cursor-pointer hover:border-[var(--color-accent)] text-center py-4">
                        <input type="radio" name="has_income" value="no" className="hidden" />
                        <span className="text-2xl block mb-2">&#10007;</span>
                        <span>No</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Are you active-duty military or a dependent?</label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="card cursor-pointer hover:border-[var(--color-accent)] text-center py-4">
                        <input type="radio" name="is_military" value="no" className="hidden" />
                        <span className="text-2xl block mb-2">&#10003;</span>
                        <span>No</span>
                      </label>
                      <label className="card cursor-pointer hover:border-[var(--color-accent)] text-center py-4">
                        <input type="radio" name="is_military" value="yes" className="hidden" />
                        <span className="text-2xl block mb-2">&#9888;</span>
                        <span>Yes</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Contact */}
              <div>
                <h2 className="text-xl font-bold mb-4">Step 3: Get Your Results</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--color-background-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                      placeholder="(555) 555-5555"
                    />
                  </div>
                </div>
              </div>

              {/* Consent */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1"
                  style={{ accentColor: 'var(--color-accent)' }}
                />
                <label className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  I agree to the <Link href="/terms" style={{ color: 'var(--color-accent)' }}>Terms</Link> and <Link href="/privacy-policy" style={{ color: 'var(--color-accent)' }}>Privacy Policy</Link>, and consent to be contacted about title loan options.
                </label>
              </div>

              {/* Submit */}
              <button type="submit" className="btn btn-primary btn-lg w-full">
                Check If I Qualify
              </button>
            </form>
          </div>

          {/* What Happens Next */}
          <div className="mt-8">
            <h3 className="text-lg font-bold text-center mb-4">What Happens Next?</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <span className="text-2xl block mb-2">&#128172;</span>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>We review your info</p>
              </div>
              <div>
                <span className="text-2xl block mb-2">&#128222;</span>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>We call with options</p>
              </div>
              <div>
                <span className="text-2xl block mb-2">&#128176;</span>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Get cash same day</p>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8">
            <div className="disclaimer-box">
              <p>
                <strong style={{ color: 'var(--color-warning)' }}>Note:</strong> This is a pre-qualification check only. Final approval is subject to verification of vehicle, income, and other requirements.
              </p>
            </div>
          </div>

          {/* Already Know You Qualify */}
          <div className="text-center mt-8">
            <p style={{ color: 'var(--color-text-muted)' }}>
              Ready to apply?{' '}
              <Link href="/apply" style={{ color: 'var(--color-accent)' }} className="font-semibold">
                Start Full Application &rarr;
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
