export function Studio() {
  return (
    <section id="studio" className="border-t border-line bg-cream">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-[0.7rem] tracking-[0.28em] text-jade">STUDIO</p>
          <p className="mt-6 max-w-xs text-sm leading-6 text-secondary">
            Programmes for model labs, cloud and infrastructure companies, developer-tool startups, and enterprise teams across Asia Pacific.
          </p>
        </div>
        <div>
          <h2 className="font-display text-4xl leading-[0.98] tracking-[-0.03em] text-inktext sm:text-6xl lg:text-7xl">
            Your name on the door. Our work in the room.
          </h2>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-secondary">
            Infinite runs Applied Hackathons, Model and API Launches, Executive Roundtables for CIO and CTO audiences, and Developer Roadshows. The work is built for developer adoption, enterprise pipeline, and regional partner ecosystems across Asia Pacific.
          </p>
          <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
            <p className="text-sm leading-6 text-secondary">
              Developer adoption. Builders work the product in the room, and leave with a clear next step on the model, API, or tool.
            </p>
            <p className="text-sm leading-6 text-secondary">
              Enterprise pipeline. CIO and CTO roundtables put the right buyers in a closed conversation with a clear agenda.
            </p>
            <p className="text-sm leading-6 text-secondary">
              Regional partner ecosystems. Roadshows and launch rooms connect cloud, infrastructure, and local partners across Asia Pacific.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
