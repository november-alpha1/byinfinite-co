type LogoProps = {
  className?: string
  markClassName?: string
  wordmarkClassName?: string
  showWordmark?: boolean
}

export function Logo({
  className = '',
  markClassName = 'h-6 w-auto sm:h-7',
  wordmarkClassName = 'font-display text-[1.65rem] leading-none tracking-[-0.03em] text-paper',
  showWordmark = true,
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/images/brand/infinite-mark-transparent.png"
        alt=""
        className={markClassName}
        width={796}
        height={307}
      />
      {showWordmark ? <span className={wordmarkClassName}>Infinite</span> : null}
    </span>
  )
}
