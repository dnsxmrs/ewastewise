'use client'

// Replaces the root layout when it fails, so it must render its own <html> and <body>
// and cannot rely on Tailwind fonts or layout components.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#080C10',
          color: '#fff',
          fontFamily: 'system-ui, sans-serif',
          textAlign: 'center',
          padding: 24,
        }}
      >
        <main>
          <h1 style={{ fontSize: 56, margin: 0, color: '#F87171' }}>500</h1>
          <h2 style={{ margin: '8px 0' }}>Something went wrong</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)' }}>
            The site hit a critical error. Please try again.
          </p>
          {error.digest && (
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>Reference: {error.digest}</p>
          )}
          <button
            type="button"
            onClick={() => reset()}
            style={{
              marginTop: 12,
              padding: '10px 24px',
              background: '#4ADE80',
              color: '#080C10',
              border: 0,
              borderRadius: 8,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  )
}
