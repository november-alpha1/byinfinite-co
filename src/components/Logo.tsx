type LogoProps = {
  className?: string
  tone?: 'mint' | 'lockup'
}

export function Logo({ className = 'h-7 w-auto', tone = 'mint' }: LogoProps) {
  if (tone === 'lockup') {
    return (
      <img
        src="/images/logo-black-on-mint.png"
        alt="Infinite"
        className={className}
        width={1932}
        height={506}
      />
    )
  }

  return (
    <img
      src="/images/logo-mint.png"
      alt="Infinite"
      className={className}
      width={1752}
      height={324}
    />
  )
}
