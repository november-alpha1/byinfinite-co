import { useEffect, useState } from 'react'

const thumbs = [
  { src: '/images/events/skyline-toast.jpg', alt: 'High-rise executive reception' },
  { src: '/images/events/vaulted-mixer-crowd.jpg', alt: 'Packed networking reception' },
  { src: '/images/events/exec-dinner-crowd.jpg', alt: 'Evening executive dinner' },
  { src: '/images/events/workshop-loft.jpg', alt: 'Waterfront loft workshop' },
  { src: '/images/events/activation-checkin.jpg', alt: 'On-site partner check-in' },
] as const

const proofs = [
  '10,000+ builders & founders onboarded',
  'Up to 12,000 attendees at flagship summits',
  'Singapore · Tokyo · Bangkok · Bengaluru',
] as const

export function ProofPill() {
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
    <div className="proof-pill group mb-5 inline-flex max-w-full flex-wrap items-center gap-3 rounded-full border border-white/15 bg-ink/45 py-1.5 pr-4 pl-1.5 shadow-[0_10px_30px_rgba(11,14,17,0.28)] backdrop-blur-md transition-[border-color,background-color] duration-300 hover:border-white/30 hover:bg-ink/60 sm:flex-nowrap">
      <div className="flex items-center pl-1" aria-hidden="true">
        {thumbs.map((thumb, thumbIndex) => (
          <span
            key={thumb.src}
            className="proof-thumb relative -ml-2 first:ml-0 inline-flex h-8 w-8 overflow-hidden rounded-full border border-ink ring-1 ring-white/25 transition-transform duration-300 ease-out"
            style={{ zIndex: thumbs.length - thumbIndex }}
          >
            <img src={thumb.src} alt="" className="h-full w-full object-cover" />
          </span>
        ))}
      </div>

      <div className="flex min-w-0 items-center gap-2.5">
        <span className="proof-dot relative inline-flex h-2 w-2 shrink-0 rounded-full bg-[#4BF5D0]" />
        <p className="text-[0.72rem] leading-5 tracking-[0.04em] text-paper sm:truncate sm:text-[0.78rem]" aria-live="polite">
          {proofs[index]}
        </p>
      </div>
    </div>
  )
}
