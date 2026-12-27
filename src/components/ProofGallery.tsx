import { proofPhotos } from '../data'

export function ProofGallery() {
  const [featured, ...rest] = proofPhotos

  return (
    <section id="rooms" className="border-t border-line bg-cream">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="font-sans text-[0.7rem] tracking-[0.28em] text-jade">FROM THE ROOM</p>
            <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-[-0.03em] text-inktext sm:text-6xl">
              Real venues. Packed rooms. Live activations.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-secondary">
            Photographs from rooms Infinite has produced: receptions, technical workshops, and on-site partner activations.
          </p>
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
              <img src={photo.src} alt={photo.alt} className="aspect-[4/3] w-full object-cover" />
              <figcaption className="px-4 py-3 text-sm text-secondary">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
