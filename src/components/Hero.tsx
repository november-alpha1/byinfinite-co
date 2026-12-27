import { ProofPill } from './ProofPill'

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink">
      <div className="relative min-h-[100svh]">
        <HeroImage className="absolute inset-0 h-full w-full object-cover object-[center_38%]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,14,17,0.18)_0%,rgba(11,14,17,0.55)_62%,rgba(11,14,17,0.88)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,14,17,0.62)_0%,rgba(11,14,17,0.28)_38%,rgba(11,14,17,0.7)_72%,#0b0e11_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,14,17,0.58)_0%,rgba(11,14,17,0.2)_52%,rgba(11,14,17,0.12)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-[16%] z-[1] flex justify-center px-5 sm:top-[18%]">
          <img
            src="/images/logo-mint.png"
            alt=""
            className="h-8 w-auto opacity-90 drop-shadow-[0_10px_28px_rgba(11,14,17,0.72)] sm:h-10 lg:h-11"
            width={1752}
            height={324}
          />
        </div>
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-10 pt-28 sm:px-8 sm:pb-14">
          <HeroCopy />
        </div>
      </div>
    </section>
  )
}

function HeroImage({ className }: { className: string }) {
  return (
    <img
      src="/images/events/vaulted-mixer-crowd.jpg"
      alt="Packed networking reception under a vaulted ceiling"
      className={className}
      width={1200}
      height={800}
    />
  )
}

function HeroCopy() {
  return (
    <div className="rise max-w-5xl border-t border-mint/30 pt-6">
      <p className="text-[0.7rem] tracking-[0.28em] text-mint sm:text-xs">
        SINGAPORE · TOKYO · BANGKOK · SEOUL · HONG KONG
      </p>
      <div className="mt-4">
        <ProofPill />
      </div>
      <h1 className="mt-4 font-display text-[2.35rem] leading-[0.94] tracking-[-0.03em] text-paper sm:text-6xl lg:text-[5.4rem]">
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
