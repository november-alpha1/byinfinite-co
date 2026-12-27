import { useRef, useState } from 'react'
import { pillarFields, pillars } from '../data'

export function Formats() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  function scrollToIndex(next: number) {
    const scroller = scrollerRef.current
    if (!scroller) return
    const clamped = Math.max(0, Math.min(pillars.length - 1, next))
    const card = scroller.children[clamped] as HTMLElement | undefined
    if (card) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      scroller.scrollTo({
        left: card.offsetLeft - scroller.offsetLeft,
        behavior: reduceMotion ? 'auto' : 'smooth',
      })
    }
    setActive(clamped)
  }

  function onScroll() {
    const scroller = scrollerRef.current
    if (!scroller) return
    const cards = [...scroller.children] as HTMLElement[]
    const left = scroller.getBoundingClientRect().left
    let closest = 0
    let distance = Number.POSITIVE_INFINITY
    cards.forEach((card, index) => {
      const delta = Math.abs(card.getBoundingClientRect().left - left)
      if (delta < distance) {
        distance = delta
        closest = index
      }
    })
    setActive(closest)
  }

  return (
    <section id="formats" className="border-t border-line bg-cream">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="font-sans text-[0.7rem] tracking-[0.28em] text-jade">PROGRAMME PILLARS</p>
            <h2 className="mt-4 max-w-3xl text-balance font-display text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-inktext sm:text-6xl sm:leading-[1.06]">
              Three pillars. The brief, in five fields.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-secondary">
            Each pillar sets out who the room is for, how it is held, what Infinite runs, what you leave with, and the scale that usually fits.
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between lg:hidden">
          <p className="font-sans text-xs tracking-[0.16em] text-secondary">
            0{active + 1} / 0{pillars.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center border border-line text-inktext disabled:opacity-35"
              aria-label="Previous pillar"
              disabled={active === 0}
              onClick={() => scrollToIndex(active - 1)}
            >
              ←
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center border border-line text-inktext disabled:opacity-35"
              aria-label="Next pillar"
              disabled={active === pillars.length - 1}
              onClick={() => scrollToIndex(active + 1)}
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={onScroll}
          className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] lg:mt-12 lg:grid lg:grid-cols-3 lg:grid-rows-[auto_auto_repeat(5,minmax(0,auto))] lg:gap-4 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {pillars.map((pillar, index) => (
            <article
              key={pillar.id}
              className="flex h-full w-[88%] shrink-0 snap-start flex-col overflow-hidden border border-line bg-white shadow-[0_18px_40px_rgba(18,20,23,0.06)] lg:w-auto lg:row-span-7 lg:grid lg:grid-rows-subgrid"
            >
              <img
                src={pillar.photo}
                alt={pillar.photoAlt}
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="border-b border-line px-5 py-6 sm:px-6">
                <p className="text-xs tracking-[0.18em] text-secondary">0{index + 1}</p>
                <h3 className="mt-3 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-inktext">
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
