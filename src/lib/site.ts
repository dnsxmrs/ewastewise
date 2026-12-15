export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ewastewise.vercel.app'
).replace(/\/$/, '')

export const REPO_URL = 'https://github.com/dnsxmrs/ewastewise'
export const CONTACT_URL = `${REPO_URL}/issues`

export const LEGAL_LAST_UPDATED = 'December 16, 2026'
// Bump this when the Privacy Policy or Terms change materially, so visitors are asked again.
export const CONSENT_VERSION = 'v1'
