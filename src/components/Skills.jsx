import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { SKILL_CLUSTERS } from '../data/skills'

const EASE = [0.22, 1, 0.36, 1]

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative mx-auto w-full max-w-content px-5 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeading
        id="skills"
        ghost="Skills"
        kicker="03 — What I work with"
        title="Skills"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CLUSTERS.map((cluster, i) => (
          <motion.div
            key={cluster.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
            className="glow-card rounded-2xl p-6"
          >
            <h3 className="mb-4 font-spartan text-sm font-bold uppercase tracking-[0.18em] text-accent">
              {cluster.label}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {cluster.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/70 transition-colors hover:border-accent/40 hover:text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
