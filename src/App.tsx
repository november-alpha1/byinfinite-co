import { useState } from 'react'
import { Footer } from './components/Footer'
import { Formats } from './components/Formats'
import { Hero } from './components/Hero'
import { Inquire } from './components/Inquire'
import { MintBand } from './components/MintBand'
import { Nav } from './components/Nav'
import { ProofGallery } from './components/ProofGallery'
import { Record } from './components/Record'
import { ScopeBuilder } from './components/Scope'
import { defaultScope, type Scope } from './data'

export default function App() {
  const [scope, setScope] = useState<Scope>(defaultScope)

  function openInquiry() {
    document.getElementById('brief')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-cream text-inktext">
      <a
        href="#rooms"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-jade focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to gallery
      </a>
      <Nav />
      <main>
        <Hero />
        <ProofGallery />
        <MintBand />
        <ScopeBuilder scope={scope} onChange={setScope} onCarry={openInquiry} />
        <Formats />
        <Record />
        <Inquire />
      </main>
      <Footer />
    </div>
  )
}
