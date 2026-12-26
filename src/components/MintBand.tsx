import { Logo } from './Logo'

export function MintBand() {
  return (
    <section className="bg-mint text-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <Logo tone="lockup" className="h-auto w-full max-w-3xl" />
        <div className="mt-12 grid gap-10 border-t border-ink/20 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <h2 className="font-display text-4xl leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            The room is the product. Everything else is in service of it.
          </h2>
          <p className="max-w-md text-base leading-7 text-ink/80">
            Infinite produces custom events for brands working across Asia Pacific. The programme can sit under your name. The curation, production, and partner execution stay with the studio.
          </p>
        </div>
      </div>
    </section>
  )
}
