import { motion } from 'framer-motion'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { CERTIFICATIONS, EDUCATION } from '../data/credentials'

const EASE = [0.22, 1, 0.36, 1]

export default function Certifications() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative mx-auto w-full max-w-content px-5 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeading
        id="education"
        ghost="Study"
        kicker="04 — Background"
        title="Certifications & Education"
      />

      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Education */}
        <div>
          <h3 className="mb-6 font-spartan text-xs font-bold uppercase tracking-[0.25em] text-white/40">
            Education
          </h3>
          {EDUCATION.map((item) => (
            <Reveal key={item.title}>
              <div className="glow-card rounded-2xl p-6">
                <p className="mb-1 font-mono text-xs tracking-wider text-accent">
                  {item.period}
                </p>
                <h4 className="font-spartan text-lg font-bold leading-snug text-white">
                  {item.title}
                </h4>
                <p className="mt-1 text-sm text-white/55">{item.detail}</p>
                <p className="mt-3 text-sm text-white/70">{item.place}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Certifications timeline */}
        <div>
          <h3 className="mb-6 font-spartan text-xs font-bold uppercase tracking-[0.25em] text-white/40">
            Certifications
          </h3>
          <ol className="relative border-l border-white/10 pl-6">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.li
                key={cert.name}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
                className="group relative mb-8 last:mb-0"
              >
                <span className="absolute -left-[1.72rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-base-900 shadow-[0_0_12px_2px_rgba(45,212,191,0.5)]" />
                <p className="font-mono text-xs tracking-wider text-accent">
                  {cert.date}
                </p>
                <h4 className="mt-1 font-spartan text-base font-bold uppercase tracking-tight text-white">
                  {cert.name}
                </h4>
                <p className="mt-0.5 text-sm text-white/55">{cert.issuer}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
