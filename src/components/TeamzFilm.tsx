import { useState } from 'react'

const YOUTUBE_ID = 'Mb7YE3AMI2Y'
const POSTER = `https://img.youtube.com/vi/${YOUTUBE_ID}/maxresdefault.jpg`
const POSTER_FALLBACK = `https://img.youtube.com/vi/${YOUTUBE_ID}/hqdefault.jpg`
const EMBED = `https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0`

export function TeamzFilm() {
  const [playing, setPlaying] = useState(false)
  const [poster, setPoster] = useState(POSTER)

  if (playing) {
    return (
      <iframe
        className="absolute inset-0 h-full w-full"
        src={EMBED}
        title="TEAMZ film"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    )
  }

  return (
    <button
      type="button"
      className="group absolute inset-0 block h-full w-full overflow-hidden text-left"
      onClick={() => setPlaying(true)}
      aria-label="Watch TEAMZ film"
    >
      <img
        src={poster}
        alt="TEAMZ summit film poster"
        className="h-full w-full object-cover"
        onError={() => {
          if (poster !== POSTER_FALLBACK) setPoster(POSTER_FALLBACK)
        }}
      />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,14,17,0.08)_0%,rgba(11,14,17,0.45)_100%)]" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex items-center gap-3 border border-paper/25 bg-ink/70 px-4 py-2.5 text-sm text-paper backdrop-blur-sm transition-colors group-hover:border-mint/60 group-hover:text-mint">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-mint text-ink">
            <span className="ml-0.5 border-y-[6px] border-l-[10px] border-y-transparent border-l-ink" />
          </span>
          Watch TEAMZ film
        </span>
      </span>
    </button>
  )
}
