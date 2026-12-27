import { Logo } from './Logo'

export function MintBand() {
  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <Logo className="h-auto w-full max-w-3xl" />
        <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <h2 className="text-balance font-display text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-inktext sm:text-6xl sm:leading-[1.06] lg:text-7xl lg:leading-[1.04]">
            Your name on the door. Our work in the room.
          </h2>
          <p className="max-w-md text-base leading-7 text-secondary">
            Infinite produces custom events for brands working across Asia Pacific. The programme can sit under your name. The curation, production, and partner execution stay with the studio.
          </p>
        </div>
      </div>
    </section>
  )
}
