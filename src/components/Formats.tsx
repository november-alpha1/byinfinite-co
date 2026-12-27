import { pillarFields, pillars } from '../data'

export function Formats() {
  return (
    <section id="formats" className="border-t border-line bg-cream">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-[0.7rem] tracking-[0.28em] text-jade">PROGRAMME PILLARS</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[0.95] tracking-[-0.03em] text-inktext sm:text-6xl">
              Three pillars. The brief, in five fields.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-secondary">
            Applied Hackathons, Model and API Launches, Executive Roundtables for CIO and CTO audiences, and Developer Roadshows. Each pillar sets out who the room is for, what Infinite runs, and the adoption or pipeline outcome.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:grid-rows-[auto_auto_repeat(5,minmax(0,auto))]">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.id}
              className="flex h-full flex-col overflow-hidden border border-line bg-white shadow-[0_18px_40px_rgba(18,20,23,0.06)] lg:row-span-7 lg:grid lg:grid-rows-subgrid"
            >
              <img
                src={pillar.photo}
                alt={pillar.photoAlt}
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="border-b border-line px-5 py-6 sm:px-6">
                <p className="text-xs tracking-[0.18em] text-secondary">0{index + 1}</p>
                <h3 className="mt-3 font-display text-3xl leading-[0.98] tracking-[-0.03em] text-inktext">
                  {pillar.name}
                </h3>
                <p className="mt-4 text-sm leading-6 text-secondary">{pillar.summary}</p>
              </div>

              <dl className="contents">
                {pillarFields.map((label) => (
                  <div key={label} className="border-b border-line px-5 py-4 last:border-b-0 sm:px-6">
                    <dt className="text-[0.68rem] tracking-[0.16em] text-jade uppercase">{label}</dt>
                    <dd className="mt-2 text-sm leading-6 text-secondary">{pillar.fields[label]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
