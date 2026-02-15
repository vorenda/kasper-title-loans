'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Application error:', error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-background)' }}>
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold mb-4" style={{ color: 'var(--color-error)', fontFamily: 'var(--font-display)' }}>500</h1>
        <h2 className="text-2xl mb-4" style={{ color: 'var(--color-text)' }}>Something Went Wrong</h2>
        <p className="mb-4" style={{ color: 'var(--color-text-muted)' }}>
          We apologize for the inconvenience. Please try again.
        </p>
        {error.digest && (
          <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
            Error ID: {error.digest}
          </p>
        )}
        <button
          onClick={reset}
          className="btn btn-primary"
        >
          Try Again
        </button>
      </div>
    </div>
  )
}
