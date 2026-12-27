import { Logo } from './Logo'

export function MintBand() {
  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <Logo
          markClassName="h-10 w-auto sm:h-12"
          wordmarkClassName="font-display text-5xl leading-none tracking-[-0.03em] text-inktext sm:text-6xl"
        />
        <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <h2 className="font-display text-4xl leading-[0.95] tracking-[-0.03em] text-inktext sm:text-6xl lg:text-7xl">
            The room is the product. Everything else is in service of it.
          </h2>
          <p className="max-w-md text-base leading-7 text-secondary">
            Infinite produces custom events for brands working across Asia Pacific. The programme can sit under your name. The curation, production, and partner execution stay with the studio.
          </p>
        </div>
      </div>
    </section>
  )
}
