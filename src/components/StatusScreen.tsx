import React from 'react'
import Link from 'next/link'

interface StatusScreenProps {
  code: string
  title: string
  message: string
  accent?: string
  actions?: React.ReactNode
  detail?: string
}

export const primaryBtn =
  'px-6 py-2.5 bg-[#4ADE80] hover:bg-[#4ADE80]/85 text-[#080C10] font-body font-semibold text-xs rounded-lg transition-colors cursor-pointer'
export const secondaryBtn =
  'px-6 py-2.5 bg-white/5 border border-white/15 hover:border-white/30 text-white font-body font-semibold text-xs rounded-lg transition-colors cursor-pointer'

export default function StatusScreen({
  code,
  title,
  message,
  accent = '#4ADE80',
  actions,
  detail,
}: StatusScreenProps) {
  return (
    <main className="relative min-h-screen bg-[#080C10] text-white flex items-center justify-center px-6 overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.05] blur-[120px] rounded-full pointer-events-none"
        style={{ background: accent }}
      />
      <div className="relative z-10 max-w-lg text-center flex flex-col items-center gap-5">
        <h1 className="font-display text-7xl md:text-9xl leading-[0.9] tracking-tight uppercase" style={{ color: accent }}>
          {code}
        </h1>
        <h2 className="font-display text-3xl md:text-4xl tracking-tight uppercase">{title}</h2>
        <p className="font-body text-sm md:text-base text-white/50 leading-relaxed">{message}</p>
        {detail && <p className="font-tech text-[10px] text-white/30">Reference: {detail}</p>}
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          {actions ?? (
            <Link href="/" className={primaryBtn}>
              Back to home
            </Link>
          )}
        </div>
      </div>
    </main>
  )
}
