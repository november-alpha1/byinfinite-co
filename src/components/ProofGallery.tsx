import { useEffect, useState } from 'react'
import { proofPhotos } from '../data'

type GallerySlide = {
  src: string
  alt: string
}

function RotatingPhoto({ slides, className }: { slides: readonly GallerySlide[]; className: string }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, 4000)

    return () => window.clearInterval(timer)
  }, [slides.length])

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {slides.map((slide, slideIndex) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slideIndex === index ? slide.alt : ''}
          aria-hidden={slideIndex !== index}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            slideIndex === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show photo ${slideIndex + 1} of ${slides.length}`}
            aria-pressed={slideIndex === index}
            onClick={() => setIndex(slideIndex)}
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              slideIndex === index ? 'bg-white' : 'bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export function ProofGallery() {
  const [featured, ...rest] = proofPhotos

  return (
    <section id="rooms" className="border-t border-line bg-cream">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div>
          <p className="font-sans text-[0.7rem] tracking-[0.28em] text-jade">FROM THE ROOM</p>
          <h2 className="mt-4 text-balance font-display text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-inktext sm:text-6xl sm:leading-[1.06]">
            Real venues. Packed rooms. Live activations.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <figure className="flex h-full flex-col overflow-hidden border border-line bg-white shadow-[0_18px_40px_rgba(18,20,23,0.06)] lg:col-span-7">
            <img
              src={featured.src}
              alt={featured.alt}
              className="aspect-[16/9] w-full object-cover object-center lg:aspect-auto lg:min-h-0 lg:flex-1"
            />
            <figcaption className="px-4 py-3 text-sm text-secondary">{featured.caption}</figcaption>
          </figure>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {rest.slice(0, 2).map((photo) => (
              <figure key={photo.src} className="overflow-hidden border border-line bg-white shadow-[0_18px_40px_rgba(18,20,23,0.06)]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className={
                    'portrait' in photo && photo.portrait
                      ? 'aspect-[4/5] w-full object-cover object-center'
                      : 'aspect-[16/10] w-full object-cover'
                  }
                />
                <figcaption className="px-4 py-3 text-sm text-secondary">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>

          {rest.slice(2).map((photo) => (
            <figure
              key={photo.src}
              className="overflow-hidden border border-line bg-white shadow-[0_18px_40px_rgba(18,20,23,0.06)] lg:col-span-4"
            >
              {'slides' in photo && photo.slides ? (
                <RotatingPhoto slides={photo.slides} className="aspect-[4/3] w-full" />
              ) : (
                <img src={photo.src} alt={photo.alt} className="aspect-[4/3] w-full object-cover" />
              )}
              <figcaption className="px-4 py-3 text-sm text-secondary">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
