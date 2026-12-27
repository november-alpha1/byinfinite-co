import { activations, programmes, record } from '../data'
import { TeamzFilm } from './TeamzFilm'

export function Record() {
  return (
    <section id="record" className="border-t border-mint/15 bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div>
          <p className="font-sans text-[0.7rem] tracking-[0.28em] text-mint">SELECTED PROGRAMMES / TRACK RECORD</p>
          <h2 className="mt-4 text-balance font-display text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-paper sm:text-6xl sm:leading-[1.06]">
            We work with the world's leading technology companies
          </h2>
        </div>

        <div className="mt-12 grid gap-px border border-mint/15 bg-mint/15 sm:grid-cols-3">
          {record.map((item) => (
            <article key={item.value} className="bg-ink px-5 py-6 sm:px-6">
              <p className="font-display text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-mint sm:text-5xl">{item.value}</p>
              <p className="mt-3 text-sm leading-6 text-soft">{item.label}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {programmes.map((programme, index) => (
            <article key={programme.id} className="flex h-full flex-col border border-mint/15 bg-panel">
              <div className="relative aspect-video overflow-hidden bg-ink">
                {programme.media === 'video' ? (
                  <TeamzFilm />
                ) : (
                  <img
                    src={programme.photo}
                    alt={programme.photoAlt}
                    className={`h-full w-full ${programme.photoClass}`}
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col px-5 py-6 sm:px-7 sm:py-7">
                <div className="mb-5 flex h-12 items-center">
                  <img
                    src={programme.logo}
                    alt={programme.logoAlt}
                    className={`w-auto object-contain ${
                      programme.id === 'teamz'
                        ? 'max-h-10 max-w-[180px]'
                        : programme.id === 'taff'
                          ? 'max-h-12 max-w-[140px]'
                          : programme.id === 'aco'
                            ? 'max-h-12 max-w-[160px] bg-[#f4f1ea] px-2 py-1'
                            : 'max-h-8 max-w-[200px]'
                    }`}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex border border-mint/30 px-3 py-1 text-[0.68rem] tracking-[0.16em] text-mint uppercase">
                    {programme.status}
                  </span>
                  <span className="text-xs tracking-[0.16em] text-mute">0{index + 1}</span>
                </div>
                <h3 className="mt-4 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-paper sm:text-4xl sm:leading-[1.06]">
                  {programme.name}
                </h3>
                <p className="mt-3 text-sm text-mute">
                  {[programme.location, programme.type].filter(Boolean).join(' ')}
                </p>
                <p className="mt-4 text-sm leading-7 text-soft">{programme.summary}</p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-mint/15 pt-5">
                  {programme.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-[0.68rem] tracking-[0.14em] text-mute uppercase">{metric.label}</dt>
                      <dd className="mt-1 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-paper">{metric.value}</dd>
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

                {'sponsors' in programme ? (
                  <div className="mt-auto border-t border-mint/15 pt-5">
                    <p className="text-[0.68rem] tracking-[0.16em] text-mute uppercase">Sponsors</p>
                    <ul
                      className={
                        programme.id === 'teamz'
                          ? 'mt-3 grid grid-cols-2 items-center gap-x-4 gap-y-4 sm:flex sm:flex-wrap sm:gap-x-6'
                          : 'mt-3 flex flex-wrap items-center gap-x-5 gap-y-3'
                      }
                    >
                      {programme.sponsors.map((sponsor) => (
                        <li key={sponsor.name} className="flex items-center">
                          <img
                            src={sponsor.logo}
                            alt={sponsor.name}
                            className={`w-auto object-contain opacity-90 ${sponsor.className}`}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 border-t border-mint/15 pt-8">
          <p className="text-center text-[0.7rem] tracking-[0.28em] text-mute md:text-left">Past managed activations at</p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 md:flex md:flex-wrap md:items-center md:gap-x-10">
            {activations.map((activation) => (
              <li key={activation.id} className="flex h-14 items-center justify-center px-2 md:h-12 md:justify-start md:px-0">
                <img
                  src={activation.logo}
                  alt={activation.name}
                  className={`w-auto object-contain opacity-90 ${activation.className}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
