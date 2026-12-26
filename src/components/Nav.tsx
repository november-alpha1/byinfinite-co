import { useEffect, useState } from 'react'
import { Logo } from './Logo'

const links = [
  { href: '#studio', label: 'Studio' },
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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-mint/15 bg-ink/92 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center" aria-label="Infinite home">
          <Logo className="h-6 w-auto sm:h-7" />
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
            className="inline-flex h-10 items-center bg-mint px-4 text-[0.8rem] font-medium tracking-[0.04em] text-ink transition-colors hover:bg-paper"
          >
            Design a Room
          </a>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="#scope"
            className="inline-flex h-9 items-center bg-mint px-3 text-xs font-medium text-ink"
          >
            Design a Room
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-mint/30 text-paper"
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
        <nav id="mobile-nav" className="border-t border-mint/10 bg-ink px-5 py-6 lg:hidden" aria-label="Mobile">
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
