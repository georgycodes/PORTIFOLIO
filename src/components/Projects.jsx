import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import HalftoneDots from './HalftoneDots'
import { PROJECTS } from '../data/projects'

const EASE = [0.22, 1, 0.36, 1]

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: EASE }}
      className="glow-card group flex flex-col rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-4 flex items-baseline gap-4">
        <span className="font-display text-2xl text-accent/70">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="font-spartan text-xl font-bold uppercase leading-tight tracking-tight text-white sm:text-2xl">
          {project.title}
        </h3>
      </div>

      <ul className="mb-6 flex flex-wrap gap-2">
        {project.tech.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/60"
          >
            {tag}
          </li>
        ))}
      </ul>

      <ul className="space-y-3">
        {project.points.map((point, i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-white/65">
            <span
              aria-hidden="true"
              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
            />
            {point}
          </li>
        ))}
      </ul>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative mx-auto w-full max-w-content px-5 py-24 sm:px-8 sm:py-32"
    >
      <HalftoneDots
        size={180}
        className="pointer-events-none absolute right-2 top-16 opacity-40 sm:right-6"
      />

      <SectionHeading
        id="projects"
        ghost="Work"
        kicker="02 — Selected work"
        title="Projects"
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <div key={project.title} className={i === 2 ? 'lg:col-span-2' : ''}>
            <ProjectCard project={project} index={i} />
          </div>
        ))}
      </div>
    </section>
  )
}
