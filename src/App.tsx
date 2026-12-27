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
import { Studio } from './components/Studio'
import { buildBrief, defaultScope, type Scope } from './data'

export default function App() {
  const [scope, setScope] = useState<Scope>(defaultScope)
  const [carriedBrief, setCarriedBrief] = useState('')

  function carryBrief() {
    setCarriedBrief(buildBrief(scope))
    document.getElementById('brief')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-cream text-inktext">
      <a
        href="#studio"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-jade focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to studio
      </a>
      <Nav />
      <main>
        <Hero />
        <Studio />
        <ProofGallery />
        <MintBand />
        <ScopeBuilder scope={scope} onChange={setScope} onCarry={carryBrief} />
        <Formats />
        <Record />
        <Inquire key={carriedBrief || 'blank'} scope={scope} carriedBrief={carriedBrief} />
      </main>
      <Footer />
    </div>
  )
}
