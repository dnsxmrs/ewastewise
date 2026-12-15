import Link from 'next/link'
import StatusScreen, { primaryBtn } from '@/components/StatusScreen'

// Rendered when unauthorized() from 'next/navigation' is called (needs experimental.authInterrupts).
export default function Unauthorized() {
  return (
    <StatusScreen
      code="401"
      accent="#F59E0B"
      title="Sign in required"
      message="You need to be signed in to view this page."
      actions={<Link href="/" className={primaryBtn}>Back to home</Link>}
    />
  )
}
