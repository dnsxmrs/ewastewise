import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage, { type LegalSection } from '@/components/LegalPage'
import { CONTACT_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'The rules for using E-WasteWise, including how to use the collection point locator, calculators and community pledge.',
  alternates: { canonical: '/terms' },
}

const sections: LegalSection[] = [
  {
    heading: 'Acceptance of these terms',
    body: (
      <p>
        By using E-WasteWise you agree to these Terms and to our{' '}
        <Link href="/privacy">Privacy Policy</Link>. If you do not agree, please do not use the site.
      </p>
    ),
  },
  {
    heading: 'What the site is',
    body: (
      <p>
        E-WasteWise is a free, informational project about responsible e-waste disposal. It is not a
        waste collector, recycler or government service, and it does not accept devices.
      </p>
    ),
  },
  {
    heading: 'Collection point information',
    body: (
      <>
        <p>
          Collection points, addresses, contact details, opening hours and accepted items are compiled
          from public sources and can change or be wrong. Distances, travel times and CO₂ figures are
          estimates.
        </p>
        <ul>
          <li>Call or email the facility to confirm hours, accepted items and accreditation before you go.</li>
          <li>Inclusion on the map is not an endorsement or a guarantee of DENR-EMB accreditation.</li>
          <li>Wipe your personal data from devices before you hand them over.</li>
        </ul>
      </>
    ),
  },
  {
    heading: 'Calculators and quizzes',
    body: (
      <p>
        The impact calculator and quiz are for education. Their results are rough estimates and not
        scientific, legal or environmental advice.
      </p>
    ),
  },
  {
    heading: 'Community pledges',
    body: (
      <>
        <p>When you submit a pledge, you confirm that:</p>
        <ul>
          <li>the information is yours to share and does not identify another person without their consent</li>
          <li>it is not unlawful, abusive, hateful, misleading or spam</li>
          <li>it contains no sensitive personal data</li>
        </ul>
        <p>
          We may remove any pledge at our discretion. Your pledge is counted in public aggregate
          statistics. See the Privacy Policy for how your data is handled.
        </p>
      </>
    ),
  },
  {
    heading: 'Acceptable use',
    body: (
      <ul>
        <li>Do not attack, overload, scrape at scale or try to break into the site or its database.</li>
        <li>Do not submit automated or fake pledges to distort the statistics.</li>
        <li>Do not use the site for anything unlawful.</li>
      </ul>
    ),
  },
  {
    heading: 'Third-party services',
    body: (
      <p>
        The site uses third-party services, including CARTO, OpenStreetMap, OSRM and Google Maps links.
        They have their own terms and privacy policies, and we are not responsible for them. Map data
        &copy; OpenStreetMap contributors &copy; CARTO.
      </p>
    ),
  },
  {
    heading: 'Intellectual property',
    body: (
      <p>
        The site&apos;s design, text and code belong to the project maintainers unless stated
        otherwise. Third-party names, logos and map data belong to their owners. You may link to the
        site freely.
      </p>
    ),
  },
  {
    heading: 'Disclaimer and liability',
    body: (
      <p>
        The site is provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any
        kind. To the extent allowed by law, the maintainers are not liable for any loss or damage
        arising from your use of the site or from relying on its information, including trips to
        collection points or disposal of your devices.
      </p>
    ),
  },
  {
    heading: 'Governing law',
    body: <p>These Terms are governed by the laws of the Republic of the Philippines.</p>,
  },
  {
    heading: 'Changes and contact',
    body: (
      <p>
        We may update these Terms. The date at the top shows the latest version, and we will ask you to
        accept again after material changes. Questions? Reach us through{' '}
        <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer">GitHub Issues</a>.
      </p>
    ),
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      intro={
        <p>
          These terms set the rules for using E-WasteWise. Please read them together with the Privacy
          Policy. They are a good-faith summary and not legal advice.
        </p>
      }
      sections={sections}
    />
  )
}
