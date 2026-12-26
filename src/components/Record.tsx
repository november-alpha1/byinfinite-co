import { activations, programmes, record } from '../data'

export function Record() {
  return (
    <section id="record" className="border-t border-mint/15 bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-[0.7rem] tracking-[0.28em] text-mint">SELECTED PROGRAMMES / TRACK RECORD</p>
            <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.03em] text-paper sm:text-6xl">
              Four programmes. Named, and linked.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-soft">
            Advisory work in Tokyo, two upcoming rooms in April 2027, and a completed developer hackathon across Asia Pacific.
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-mint/15 bg-mint/15 sm:grid-cols-3">
          {record.map((item) => (
            <article key={item.value} className="bg-ink px-5 py-6 sm:px-6">
              <p className="font-display text-4xl tracking-[-0.04em] text-mint sm:text-5xl">{item.value}</p>
              <p className="mt-3 text-sm leading-6 text-soft">{item.label}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {programmes.map((programme, index) => (
            <article key={programme.id} className="flex h-full flex-col border border-mint/15 bg-panel">
              <div
                className={`relative flex items-center justify-center overflow-hidden bg-ink ${
                  'photo' in programme ? 'md:h-72' : 'h-56 md:h-72'
                }`}
              >
                {'photo' in programme ? (
                  <div className="grid w-full md:h-full md:grid-cols-2">
                    <img
                      src={programme.photo}
                      alt={programme.photoAlt}
                      className="h-48 w-full object-cover object-[68%_42%] md:h-full"
                    />
                    <div className="flex items-center justify-center bg-[#f4f1ea] p-4 md:h-full md:p-5">
                      <img
                        src={programme.logo}
                        alt={programme.logoAlt}
                        className="h-auto w-full max-w-[280px] object-contain md:max-h-full md:max-w-none"
                      />
                    </div>
                  </div>
                ) : (
                  <img
                    src={programme.logo}
                    alt={programme.logoAlt}
                    className={`h-auto w-full object-contain ${
                      programme.id === 'teamz'
                        ? 'max-h-36 max-w-[420px] px-10 py-6 sm:max-h-44 sm:px-14'
                        : programme.id === 'taff'
                          ? 'max-h-44 max-w-[240px] px-8'
                          : 'max-h-20 max-w-[340px] px-8'
                    }`}
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col px-5 py-6 sm:px-7 sm:py-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex border border-mint/30 px-3 py-1 text-[0.68rem] tracking-[0.16em] text-mint uppercase">
                    {programme.status}
                  </span>
                  <span className="text-xs tracking-[0.16em] text-mute">0{index + 1}</span>
                </div>
                <h3 className="mt-4 font-display text-3xl leading-none tracking-[-0.03em] text-paper sm:text-4xl">
                  {programme.name}
                </h3>
                <p className="mt-3 text-sm text-mute">
                  {programme.location} {programme.type}
                </p>
                <p className="mt-4 text-sm leading-7 text-soft">{programme.summary}</p>

                <dl className={`mt-6 grid gap-4 border-t border-mint/15 pt-5 ${programme.metrics.length > 2 ? 'grid-cols-2' : 'grid-cols-2'}`}>
                  {programme.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-[0.68rem] tracking-[0.14em] text-mute uppercase">{metric.label}</dt>
                      <dd className="mt-1 font-display text-3xl tracking-[-0.03em] text-paper">{metric.value}</dd>
                    </div>
                  ))}
                </dl>

                <a
                  href={programme.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex text-sm text-mint underline decoration-mint/40 underline-offset-4 hover:decoration-mint"
                >
                  {programme.linkLabel}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 border-t border-mint/15 pt-8">
          <p className="text-[0.7rem] tracking-[0.28em] text-mute">Past managed activations at</p>
          <ul className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-7 sm:gap-x-14">
            {activations.map((activation) => (
              <li key={activation.id} className="flex items-center">
                <img
                  src={activation.logo}
                  alt={activation.name}
                  className={`w-auto object-contain ${activation.className}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
