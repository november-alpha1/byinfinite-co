import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-mint/15 bg-ink">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo className="h-7 w-auto" />
          <p className="mt-4 text-sm text-mute">byinfinite.co</p>
        </div>
        <p className="max-w-md text-sm leading-6 text-mute md:text-right">
          © 2026 Infinite. Operated by November Alpha PTE. LTD. - Singapore HQ 🇸🇬
        </p>
      </div>
    </footer>
  )
}
