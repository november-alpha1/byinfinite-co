export function Studio() {
  return (
    <section id="studio" className="border-t border-line bg-cream">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-[0.7rem] tracking-[0.28em] text-jade">STUDIO</p>
          <p className="mt-6 max-w-xs text-sm leading-6 text-secondary">
            White-label production for AI, Web3, cloud, and enterprise ecosystems across Asia Pacific.
          </p>
        </div>
        <div>
          <h2 className="font-display text-4xl leading-[0.98] tracking-[-0.03em] text-inktext sm:text-6xl lg:text-7xl">
            Your name on the door. Our work in the room.
          </h2>
          <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
            <p className="text-sm leading-6 text-secondary">
              We start with the audience. Who is invited, why they come, and what they should leave with.
            </p>
            <p className="text-sm leading-6 text-secondary">
              Then the programme. The format, the hosts, the hours, and the conversations that justify the gathering.
            </p>
            <p className="text-sm leading-6 text-secondary">
              Then production. Venue, partners, guest flow, and the follow-up after the room clears.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
