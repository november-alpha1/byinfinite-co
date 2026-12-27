import { useEffect, useState } from 'react'
import { ProofPill } from './ProofPill'

const links = [
  { href: '#studio', label: 'Studio' },
  { href: '#scope', label: 'Scope' },
  { href: '#formats', label: 'Pillars' },
  { href: '#record', label: 'Programmes' },
  { href: '#brief', label: 'Brief' },
]

const socials = [
  {
    href: 'https://x.com/nateacton',
    label: 'X',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    href: 'https://www.linkedin.com/in/nathanielacton',
    label: 'LinkedIn',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5 fill-current">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
] as const

function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-soft transition-colors hover:text-mint sm:h-8 sm:w-8"
        >
          {social.icon}
        </a>
      ))}
    </div>
  )
}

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
              className="text-[0.8rem] tracking-[0.08em] text-soft uppercase transition-colors hover:text-mint"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#scope"
            className="inline-flex h-10 items-center rounded-full bg-mint px-4 text-[0.8rem] font-medium tracking-[0.04em] text-ink transition-colors hover:bg-paper"
          >
            Design a Room
          </a>
          <SocialLinks />
        </nav>

        <div className="flex shrink-0 items-center gap-1 lg:hidden">
          <SocialLinks />
          <a
            href="#scope"
            className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full bg-mint px-2.5 text-xs font-medium text-ink sm:px-3"
          >
            Design a Room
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
                className="font-display text-3xl text-paper"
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
