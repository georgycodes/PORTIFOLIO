import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SplineRobot from './SplineRobot'

// Exact copy — do not rewrite.
const BLOCKS = [
  `I'm an AI & Data Science student who loves turning ideas into things that actually work. I'm fascinated by what happens underneath the surface of AI, from how data becomes tokens to how models learn patterns and make decisions.`,
  `I enjoy building projects that sit at the intersection of AI, software engineering, and real-world problem solving. I've worked on everything from BPE tokenizers and AI systems to backend applications and computer-vision projects, constantly pushing myself to understand not just how something works, but why.`,
  `I'm at my best when I'm learning something difficult, breaking it apart, experimenting with it, and eventually making it my own.`,
  `Outside of code, I'm drawn to challenges that push me beyond my comfort zone. Hackathons, new technologies, ambitious projects, and the occasional completely unreasonable idea are usually where you'll find me.`,
  `Currently: learning, building, breaking things, fixing them, and trying to make the next project a little better than the last.`,
]

export default function About() {
  const robotHostRef = useRef(null)
  const [showRobot, setShowRobot] = useState(false)

  // Only load the heavy 3D scene once the section is near the viewport.
  useEffect(() => {
    const el = robotHostRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShowRobot(true)
          io.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative mx-auto w-full max-w-content px-5 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeading id="about" ghost="About" kicker="01 — Who I am" title="About Me" />

      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="max-w-2xl space-y-7">
          {BLOCKS.map((text, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p
                className={
                  i === 0
                    ? 'font-serif text-xl leading-relaxed text-white/90 sm:text-2xl'
                    : 'text-base leading-relaxed text-white/60 sm:text-lg'
                }
              >
                {text}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Interactive 3D robot — large screens only (keeps mobile light) */}
        <div
          ref={robotHostRef}
          className="relative hidden min-h-[460px] items-stretch lg:flex"
        >
          <div className="glow-card sticky top-24 h-[460px] w-full overflow-hidden rounded-3xl">
            {showRobot && <SplineRobot className="h-full w-full" />}
            <p className="pointer-events-none absolute left-5 top-5 z-10 max-w-[12rem] font-spartan text-xs uppercase tracking-[0.2em] text-white/45">
              Say hi — it follows your cursor
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
