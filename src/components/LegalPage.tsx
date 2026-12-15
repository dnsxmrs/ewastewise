import React from 'react'
import Link from 'next/link'
import { LEGAL_LAST_UPDATED } from '@/lib/site'

export interface LegalSection {
  heading: string
  body: React.ReactNode
}

interface LegalPageProps {
  eyebrow: string
  title: string
  intro: React.ReactNode
  sections: LegalSection[]
}

export default function LegalPage({ eyebrow, title, intro, sections }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-[#080C10] text-white">
      <div className="max-w-3xl mx-auto px-6 py-14 lg:py-20">
        <Link
          href="/"
          className="font-tech text-[10px] uppercase tracking-[0.25em] text-white/40 hover:text-[#4ADE80] transition-colors"
        >
          ← Back to E-WasteWise
        </Link>

        <header className="mt-10 mb-12 flex flex-col gap-3">
          <p className="font-tech text-[10px] tracking-[0.3em] text-[#4ADE80] uppercase">{eyebrow}</p>
          <h1 className="font-display text-5xl md:text-7xl tracking-tight leading-[0.95] uppercase">
            {title}
          </h1>
          <p className="font-tech text-[10px] uppercase tracking-wider text-white/30">
            Last updated: {LEGAL_LAST_UPDATED}
          </p>
          <div className="font-body text-white/60 leading-relaxed mt-2">{intro}</div>
        </header>

        <nav aria-label="On this page" className="mb-12 border border-white/[0.06] rounded-2xl p-5 bg-white/[0.01]">
          <p className="font-tech text-[9px] uppercase tracking-wider text-white/40 mb-3">Contents</p>
          <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 font-body text-sm text-white/60 list-decimal list-inside">
            {sections.map((s, i) => (
              <li key={s.heading}>
                <a href={`#section-${i + 1}`} className="hover:text-[#4ADE80] transition-colors">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col gap-10">
          {sections.map((s, i) => (
            <section key={s.heading} id={`section-${i + 1}`} className="scroll-mt-8">
              <h2 className="font-body text-xl font-semibold text-white mb-3">
                {i + 1}. {s.heading}
              </h2>
              <div className="font-body text-sm text-white/60 leading-relaxed flex flex-col gap-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5 [&_a]:text-[#4ADE80] [&_a:hover]:underline [&_strong]:text-white/80">
                {s.body}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-16 pt-6 border-t border-white/[0.06] flex flex-wrap gap-x-6 gap-y-2 font-tech text-[10px] uppercase tracking-wider text-white/40">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white">Terms of Service</Link>
        </footer>
      </div>
    </div>
  )
}
