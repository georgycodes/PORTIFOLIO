import { SECTION_IDS } from './data/sections'
import useScrollSpy from './hooks/useScrollSpy'
import useSmoothScroll from './hooks/useSmoothScroll'
import PixelTrail from './components/PixelTrail'
import TopNav from './components/TopNav'
import SectionNav from './components/SectionNav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import GradientFooter from './components/GradientFooter'

export default function App() {
  const activeId = useScrollSpy(SECTION_IDS)
  const scrollTo = useSmoothScroll()

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-base-900 via-base-900 to-base-800 text-white">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-base-900"
      >
        Skip to content
      </a>

      <PixelTrail />
      <TopNav activeId={activeId} onNavigate={scrollTo} />

      <main>
        <Hero onNavigate={scrollTo} />
        <About />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>

      <GradientFooter onNavigate={scrollTo} />

      <SectionNav activeId={activeId} onNavigate={scrollTo} />
    </div>
  )
}
