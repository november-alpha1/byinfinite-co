import { useEffect, useState } from 'react'
import { ProofPill } from './ProofPill'

const links = [
  { href: '#scope', label: 'Scope' },
  { href: '#formats', label: 'Pillars' },
  { href: '#record', label: 'Programmes' },
  { href: '#brief', label: 'Brief' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto flex h-[3.6rem] max-w-[1400px] items-center justify-between rounded-full border px-3 backdrop-blur-md transition-colors duration-300 sm:px-5 ${
          scrolled || open
            ? 'border-white/10 bg-ink/88 shadow-[0_10px_30px_rgba(11,14,17,0.28)]'
            : 'border-white/10 bg-ink/72'
        }`}
      >
        <a href="#top" className="flex min-w-0 items-center" aria-label="Infinite home">
          <ProofPill compact />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-[0.8rem] tracking-[0.08em] text-soft uppercase transition-colors hover:text-mint"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#brief"
            className="inline-flex h-10 items-center rounded-full bg-mint px-4 font-sans text-[0.8rem] font-medium tracking-[0.04em] text-ink transition-colors hover:bg-paper"
          >
            Design your event
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <a
            href="#brief"
            className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full bg-mint px-3 font-sans text-xs font-medium text-ink"
          >
            Design your event
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-mint/30 text-paper"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="flex flex-col gap-1.5">
              <span className={`block h-px w-4 bg-paper transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`block h-px w-4 bg-paper transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className="mx-auto mt-2 max-w-[1400px] rounded-3xl border border-white/10 bg-ink px-5 py-6 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-paper"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  )
}
