import Link from 'next/link'
import StatusScreen, { primaryBtn } from '@/components/StatusScreen'

// Rendered when forbidden() from 'next/navigation' is called (needs experimental.authInterrupts).
export default function Forbidden() {
  return (
    <StatusScreen
      code="403"
      accent="#F59E0B"
      title="Access denied"
      message="You do not have permission to view this page."
      actions={<Link href="/" className={primaryBtn}>Back to home</Link>}
    />
  )
}
