'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import StatusScreen, { primaryBtn, secondaryBtn } from '@/components/StatusScreen'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <StatusScreen
      code="500"
      accent="#F87171"
      title="Something went wrong"
      message="An unexpected error occurred. You can try again, or head back to the home page."
      detail={error.digest}
      actions={
        <>
          <button type="button" onClick={() => reset()} className={primaryBtn}>
            Try again
          </button>
          <Link href="/" className={secondaryBtn}>Back to home</Link>
        </>
      }
    />
  )
}
