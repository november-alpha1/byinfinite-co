export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink">
      <div className="relative hidden min-h-[100svh] lg:block">
        <HeroImage className="absolute inset-0 h-full w-full object-cover object-[center_42%]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,15,20,0.28)_0%,rgba(11,15,20,0.08)_34%,rgba(11,15,20,0.55)_68%,#0b0f14_100%)]" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-8 pb-14 pt-28">
          <HeroCopy />
        </div>
      </div>

      <div className="lg:hidden">
        <div className="pt-[4.25rem]">
          <HeroImage className="h-auto w-full" />
        </div>
        <div className="px-5 py-8">
          <HeroCopy />
        </div>
      </div>
    </section>
  )
}

function HeroImage({ className }: { className: string }) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet="/images/hero-rooftop-1280.webp 1280w, /images/hero-rooftop.webp 2048w"
        sizes="100vw"
      />
      <img
        src="/images/hero-rooftop.png"
        srcSet="/images/hero-rooftop-1280.jpg 1280w, /images/hero-rooftop.jpg 2048w, /images/hero-rooftop.png 2048w"
        sizes="100vw"
        alt="Guests on a twilight rooftop, with the Infinite mark in the sky above the city"
        className={className}
        width={2048}
        height={1152}
      />
    </picture>
  )
}

function HeroCopy() {
  return (
    <div className="rise max-w-5xl border-t border-mint/30 pt-6">
      <p className="text-[0.7rem] tracking-[0.28em] text-mint sm:text-xs">
        SINGAPORE · TOKYO · BANGKOK · SEOUL · HONG KONG
      </p>
      <h1 className="mt-4 font-display text-[2.7rem] leading-[0.94] tracking-[-0.03em] text-paper sm:text-6xl lg:text-[6.4rem]">
        Custom events, produced for the room you actually need.
      </h1>
      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-xl text-sm leading-6 text-soft sm:text-base sm:leading-7">
          Flagship AI and frontier events across Asia Pacific. We produce custom summits, hackathons, and executive gatherings for builders, founders, and investors.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#scope"
            className="inline-flex h-12 items-center justify-center bg-mint px-6 text-sm font-medium text-ink transition-colors hover:bg-paper"
          >
            Design the room
          </a>
          <a
            href="#studio"
            className="inline-flex h-12 items-center justify-center border border-paper/30 px-6 text-sm text-paper transition-colors hover:border-mint hover:text-mint"
          >
            Enter the studio
          </a>
        </div>
      </div>
    </div>
  )
}
