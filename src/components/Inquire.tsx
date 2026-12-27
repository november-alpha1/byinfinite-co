const typeformUrl = 'https://form.typeform.com/to/xlKujmCf'
const typeformEmbedUrl =
  'https://form.typeform.com/to/xlKujmCf?typeform-embed-id=infinite&typeform-embed=embed-widget&embed-hide-headers=true&embed-hide-footer=true&embed-opacity=100'
const calendlyUrl = 'https://calendly.com/nate-teamz/infinite-intro-call'

export function Inquire() {
  return (
    <section id="brief" className="border-t border-line bg-cream">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <p className="font-sans text-[0.7rem] tracking-[0.28em] text-jade">BRIEF</p>
        <h2 className="mt-4 text-balance font-display text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-inktext sm:text-6xl sm:leading-[1.06]">
          Design your event.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-7 text-secondary">
          Three quick steps. We follow up within 24 hours.
        </p>

        <div className="mt-10 overflow-hidden border border-white/10 bg-[#0A0A0A] shadow-[0_18px_40px_rgba(18,20,23,0.12)]">
          <iframe
            title="Infinite event inquiry"
            src={typeformEmbedUrl}
            className="block h-[780px] w-full border-0 bg-[#0A0A0A] sm:h-[640px]"
            allow="camera; microphone; autoplay; encrypted-media; fullscreen"
          />
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-secondary">
            Prefer full screen?{' '}
            <a
              href={typeformUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-jade underline decoration-jade/30 underline-offset-4 transition-colors hover:text-jadehover"
            >
              Open the 3-step form
            </a>
          </p>
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-jade underline decoration-jade/30 underline-offset-4 transition-colors hover:text-jadehover"
          >
            Book a 30-min call
          </a>
        </div>
      </div>
    </section>
  )
}
