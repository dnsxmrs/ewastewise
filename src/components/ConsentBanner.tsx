'use client'

import React, { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CONSENT_VERSION } from '@/lib/site'

const STORAGE_KEY = 'ewastewise:terms-accepted'
const CHANGE_EVENT = 'ewastewise:consent-change'

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(CHANGE_EVENT, onChange)
  }
}

function getSnapshot(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

// During SSR and hydration, report "accepted" so the banner never flashes or mismatches.
function getServerSnapshot(): string | null {
  return CONSENT_VERSION
}

export default function ConsentBanner() {
  const pathname = usePathname()
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const isLegalPage = pathname === '/privacy' || pathname === '/terms'
  if (stored === CONSENT_VERSION || isLegalPage) return null

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, CONSENT_VERSION)
    } catch {
      // Storage unavailable (private mode): the banner will reappear next visit.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT))
  }

  return (
    <div
      role="dialog"
      aria-labelledby="consent-title"
      aria-describedby="consent-desc"
      className="fixed inset-x-0 bottom-0 z-[100] p-3 sm:p-5 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-4xl mx-auto bg-[#0A0F14]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-5 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
        <div className="flex-1">
          <p id="consent-title" className="font-tech text-[10px] uppercase tracking-[0.25em] text-[#4ADE80] mb-1.5">
            Before you continue
          </p>
          <p id="consent-desc" className="font-body text-xs sm:text-sm text-white/60 leading-relaxed">
            We use your location (only if you allow it) to find nearby collection points, and we store
            pledge details you submit. Read our{' '}
            <Link href="/privacy" className="text-[#4ADE80] hover:underline">Privacy Policy</Link> and{' '}
            <Link href="/terms" className="text-[#4ADE80] hover:underline">Terms of Service</Link>. By
            continuing you agree to them.
          </p>
        </div>
        <button
          type="button"
          onClick={accept}
          className="shrink-0 px-6 py-2.5 bg-[#4ADE80] hover:bg-[#4ADE80]/85 text-[#080C10] font-body font-semibold text-xs rounded-lg transition-colors cursor-pointer"
        >
          I Agree
        </button>
      </div>
    </div>
  )
}
