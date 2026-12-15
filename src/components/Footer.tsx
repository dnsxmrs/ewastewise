import React from 'react'
import Link from 'next/link'
import { REPO_URL, CONTACT_URL } from '@/lib/site'

const QUICK_LINKS = [
  { label: 'Home', href: '#Home' },
  { label: 'About', href: '#About' },
  { label: 'Education Hub', href: '#Education' },
  { label: 'Impact Tools', href: '#Tools' },
  { label: 'Find a Drop-Off', href: '#Locator' },
  { label: 'Community Pledge', href: '#Community' },
]

const CREDITS = [
  { label: 'Next.js', href: 'https://nextjs.org' },
  { label: 'Leaflet', href: 'https://leafletjs.com' },
  { label: 'OpenStreetMap', href: 'https://www.openstreetmap.org/copyright' },
  { label: 'CARTO', href: 'https://carto.com/attributions' },
  { label: 'OSRM', href: 'https://project-osrm.org' },
  { label: 'Neon', href: 'https://neon.tech' },
  { label: 'Vercel', href: 'https://vercel.com' },
]

const linkClass = 'font-body text-sm text-white/50 hover:text-[#4ADE80] transition-colors duration-200'
const headingClass = 'font-tech text-[10px] uppercase tracking-[0.25em] text-white/30 mb-4'

const Footer: React.FC = () => {
  return (
    <footer
      id="site-footer"
      className="relative min-h-screen snap-start flex flex-col justify-between bg-[#080C10] border-t border-white/5 px-8 pt-20 pb-8 overflow-y-auto"
    >
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#4ADE80] opacity-[0.03] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 my-auto grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        {/* Brand */}
        <div className="flex flex-col gap-4 max-w-sm">
          <p className="font-display text-5xl text-white tracking-tight leading-none uppercase">
            E-<span className="text-[#4ADE80]">Waste</span>Wise
          </p>
          <p className="font-body text-sm text-white/50 leading-relaxed">
            Learn, find a drop-off point and pledge. A community project for responsible e-waste
            disposal in the Philippines.
          </p>
          <a
            href="https://emb.gov.ph"
            target="_blank"
            rel="noopener noreferrer"
            className="font-tech text-[10px] uppercase tracking-wider text-[#4ADE80] hover:underline w-fit"
          >
            DENR-EMB official site ↗
          </a>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links">
          <h3 className={headingClass}>Quick Links</h3>
          <ul className="flex flex-col gap-2.5">
            {QUICK_LINKS.map(l => (
              <li key={l.href}>
                <a href={l.href} className={linkClass}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Important links */}
        <nav aria-label="Important links">
          <h3 className={headingClass}>Important Links</h3>
          <ul className="flex flex-col gap-2.5">
            <li><Link href="/privacy" className={linkClass}>Privacy Policy</Link></li>
            <li><Link href="/terms" className={linkClass}>Terms of Service</Link></li>
            <li><a href="/sitemap.xml" className={linkClass}>Sitemap</a></li>
            <li>
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Source Code ↗
              </a>
            </li>
            <li>
              <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Report an Issue ↗
              </a>
            </li>
          </ul>
        </nav>

        {/* Credits & maintainers */}
        <div>
          <h3 className={headingClass}>Credits</h3>
          <p className="font-body text-sm text-white/50 mb-4">
            Maintained by{' '}
            <a
              href="https://github.com/dnsxmrs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-[#4ADE80] transition-colors"
            >
              @dnsxmrs
            </a>
            .
          </p>
          <p className="font-body text-xs text-white/40 mb-2">Built with and powered by</p>
          <ul className="flex flex-wrap gap-2">
            {CREDITS.map(c => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-tech text-[9px] uppercase tracking-wider text-white/50 hover:text-[#4ADE80] border border-white/[0.08] hover:border-[#4ADE80]/40 rounded px-2 py-1 transition-colors"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 mt-16 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <p className="font-tech text-[10px] text-white/30 uppercase tracking-wider">
          © {new Date().getFullYear()} E-WasteWise. All rights reserved.
        </p>
        <p className="font-body text-[11px] text-white/30 max-w-xl leading-relaxed md:text-right">
          For information only. Confirm hours, accepted items and accreditation with each facility.
          Map data © OpenStreetMap contributors © CARTO.
        </p>
      </div>
    </footer>
  )
}

export default Footer
