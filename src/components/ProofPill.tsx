import { useEffect, useState } from 'react'

const badges = ['SG', 'TYO', 'BKK', 'SEL', 'HKG', 'LDN'] as const

const proofs = [
  'Up to 12,000 attendees at flagship summits',
  '10,000+ builders & founders onboarded',
  'Singapore · Tokyo · Bangkok · Bengaluru',
] as const

const mobileProofs = [
  '12,000+ attendees',
  '10,000+ builders',
  'SG · TYO · BKK · LDN',
] as const

export function ProofPill({ compact = false }: { compact?: boolean }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % proofs.length)
    }, 3200)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div
      className={`proof-pill group inline-flex max-w-full items-center rounded-full border border-white/15 bg-ink/45 shadow-[0_10px_30px_rgba(11,14,17,0.28)] backdrop-blur-md transition-[border-color,background-color] duration-300 hover:border-white/30 hover:bg-ink/60 ${
        compact
          ? 'h-9 gap-1 py-0.5 pr-2 pl-1.5 sm:h-10 sm:gap-2 sm:pr-3 sm:pl-1'
          : 'gap-2 py-1.5 pr-3 pl-1.5 sm:gap-3 sm:pr-4'
      }`}
    >
      <div className={`items-center ${compact ? 'hidden pl-0.5 sm:flex' : 'flex pl-1'}`} aria-hidden="true">
        {badges.map((badge, badgeIndex) => (
          <span
            key={badge}
            className={`proof-thumb relative inline-flex items-center justify-center rounded-full border border-ink bg-panel tracking-[0.08em] text-mint ring-1 ring-white/25 transition-transform duration-300 ease-out ${
              compact
                ? '-ml-1.5 h-5 w-5 text-[0.42rem] first:ml-0 sm:h-6 sm:w-6 sm:text-[0.48rem]'
                : '-ml-2 h-7 w-7 text-[0.52rem] first:ml-0 sm:h-8 sm:w-8 sm:text-[0.58rem]'
            }`}
            style={{ zIndex: badges.length - badgeIndex }}
          >
            {badge}
          </span>
        ))}
      </div>

      <div className={`flex min-w-0 items-center ${compact ? 'gap-1.5' : 'gap-2.5'}`}>
        <span className={`proof-dot relative inline-flex h-2 w-2 shrink-0 rounded-full bg-[#4BF5D0] ${compact ? 'max-[379px]:hidden' : ''}`} />
        {compact ? (
          <p className="proof-swap w-[7.35rem] overflow-hidden whitespace-nowrap text-[0.62rem] leading-4 tracking-[0.02em] text-paper sm:hidden" aria-live="polite">
            <span key={mobileProofs[index]} className="block truncate">
              {mobileProofs[index]}
            </span>
          </p>
        ) : null}
        <p
          className={`tracking-[0.03em] text-paper ${
            compact ? 'hidden text-[0.7rem] leading-4 sm:block' : 'text-[0.68rem] leading-5 sm:text-[0.78rem]'
          }`}
          aria-live="polite"
        >
          {proofs[index]}
        </p>
      </div>
    </div>
  )
}
