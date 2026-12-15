import type { Metadata } from 'next'
import Link from 'next/link'
import StatusScreen, { primaryBtn, secondaryBtn } from '@/components/StatusScreen'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <StatusScreen
      code="404"
      title="Page not found"
      message="The page you are looking for does not exist or has moved. Let's get you back to recycling."
      actions={
        <>
          <Link href="/" className={primaryBtn}>Back to home</Link>
          <Link href="/#Locator" className={secondaryBtn}>Find a drop-off point</Link>
        </>
      }
    />
  )
}
