import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage, { type LegalSection } from '@/components/LegalPage'
import { CONTACT_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How E-WasteWise collects, uses and protects your personal data, including pledge details and location, under the Philippine Data Privacy Act of 2012.',
  alternates: { canonical: '/privacy' },
}

const sections: LegalSection[] = [
  {
    heading: 'Who we are',
    body: (
      <p>
        E-WasteWise is an informational website about e-waste management and recycling in the
        Philippines, maintained by <a href="https://github.com/dnsxmrs">@dnsxmrs</a>. For this policy,
        the maintainer is the &quot;personal information controller&quot;. You can reach us through{' '}
        <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer">GitHub Issues</a>.
      </p>
    ),
  },
  {
    heading: 'What we collect',
    body: (
      <>
        <p><strong>Information you give us (Community Pledge form):</strong></p>
        <ul>
          <li>Name (you may use a nickname) and city</li>
          <li>The type of pledge you choose</li>
          <li>An optional commitment note (up to 150 characters)</li>
          <li>The date and time you submitted</li>
        </ul>
        <p>
          Do not put sensitive information in the form, such as phone numbers, addresses, government IDs
          or health details.
        </p>
        <p><strong>Information from your device (Locator map):</strong></p>
        <ul>
          <li>
            Your approximate or precise location, only if you allow it in your browser prompt. We do
            not store it on our servers.
          </li>
          <li>
            Your IP address and browser details, which are handled automatically by our hosting and
            map providers when you load the site.
          </li>
        </ul>
        <p>
          We do not run advertising or analytics trackers, and we do not use advertising cookies.
        </p>
      </>
    ),
  },
  {
    heading: 'How we use it',
    body: (
      <ul>
        <li>To record your pledge and show aggregate community statistics (totals and percentages).</li>
        <li>To show distances and routes from you to collection points, calculated in your browser.</li>
        <li>To keep the site secure, working and free of abuse.</li>
      </ul>
    ),
  },
  {
    heading: 'Your location',
    body: (
      <>
        <p>
          The Locator asks your browser for your location. You can refuse, and the map then uses a
          default point in Manila. Your coordinates stay in your browser, with two exceptions:
        </p>
        <ul>
          <li>
            To draw a road route, your coordinates and the chosen center&apos;s coordinates are sent to
            the public OSRM routing server (<code>router.project-osrm.org</code>).
          </li>
          <li>
            If you click &quot;Directions in Google Maps&quot;, your coordinates are included in the link
            that opens on Google Maps, which is governed by Google&apos;s own privacy policy.
          </li>
        </ul>
        <p>You can withdraw permission at any time in your browser&apos;s site settings.</p>
      </>
    ),
  },
  {
    heading: 'Local storage',
    body: (
      <p>
        We save one small item in your browser&apos;s local storage to remember that you accepted this
        policy and our Terms, so we do not ask again. It contains no personal data. Clearing your
        browser data removes it.
      </p>
    ),
  },
  {
    heading: 'Who we share it with',
    body: (
      <>
        <p>We do not sell your data. These service providers process data on our behalf or when you use the site:</p>
        <ul>
          <li><strong>Neon</strong>: database that stores pledges.</li>
          <li><strong>Vercel</strong>: hosting, which keeps standard server logs including IP addresses.</li>
          <li><strong>CARTO</strong> and <strong>OpenStreetMap</strong> contributors: map tiles. Your browser requests tiles directly, so CARTO sees your IP address and the map area you view.</li>
          <li><strong>OSRM</strong>: route calculation, as described above.</li>
        </ul>
        <p>
          Some of these providers operate outside the Philippines, so your data may be processed in
          other countries.
        </p>
      </>
    ),
  },
  {
    heading: 'How long we keep it',
    body: (
      <p>
        Pledges are kept until you ask us to delete them or the project ends. We keep nothing about
        your location. Provider logs follow each provider&apos;s own retention rules.
      </p>
    ),
  },
  {
    heading: 'Your rights',
    body: (
      <>
        <p>Under the Data Privacy Act of 2012 (Republic Act No. 10173) you have the right to:</p>
        <ul>
          <li>be informed about how your data is processed</li>
          <li>access the data we hold about you</li>
          <li>object to processing, or withdraw your consent</li>
          <li>correct inaccurate data</li>
          <li>have your data erased or blocked</li>
          <li>data portability</li>
          <li>claim compensation for damages from unlawful processing</li>
        </ul>
        <p>
          To use any of these rights, open an issue or contact us through the link above. Tell us the
          name, city and approximate date of your pledge so we can find it. Do not post private details
          publicly. Ask for a private channel first. You may also file a complaint with the{' '}
          <a href="https://privacy.gov.ph" target="_blank" rel="noopener noreferrer">
            National Privacy Commission
          </a>.
        </p>
      </>
    ),
  },
  {
    heading: 'Security',
    body: (
      <p>
        Data is sent over HTTPS and stored with a managed database provider. We limit access to the
        database credentials. No system is perfectly secure, so we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    heading: 'Children',
    body: (
      <p>
        E-WasteWise is not directed at children under 13. If you are under 18, ask a parent or
        guardian before submitting a pledge.
      </p>
    ),
  },
  {
    heading: 'Changes to this policy',
    body: (
      <p>
        We may update this policy. The date at the top shows the latest version. For material changes
        we will ask you to accept again. See also our <Link href="/terms">Terms of Service</Link>.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what personal data E-WasteWise collects, why, and what control you have.
          It is written to follow the Philippine Data Privacy Act of 2012. It is a good-faith summary
          and not legal advice.
        </p>
      }
      sections={sections}
    />
  )
}
