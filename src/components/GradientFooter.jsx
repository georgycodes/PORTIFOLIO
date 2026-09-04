import { motion } from 'framer-motion'
import { SECTIONS } from '../data/sections'
import { PROJECTS } from '../data/projects'

const EASE = [0.22, 1, 0.36, 1]

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/georgycodes' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/georgy-antony-pious-b5b795266/',
  },
  { label: 'Email', href: 'mailto:georgyantonypious@gmail.com' },
]

export default function GradientFooter({ onNavigate }) {
  const go = (id) => (e) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(id)
  }

  return (
    <footer className="relative mt-10 overflow-hidden rounded-t-[2.5rem] border-t border-white/10">
      {/* gradient wash + glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: [
            'radial-gradient(90% 120% at 12% 0%, rgba(45,212,191,0.30) 0%, rgba(45,212,191,0) 55%)',
            'radial-gradient(80% 120% at 90% 10%, rgba(37,99,235,0.28) 0%, rgba(37,99,235,0) 55%)',
            'linear-gradient(180deg, #071f2b 0%, #06121d 40%, #05070d 100%)',
          ].join(', '),
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/4 -z-10 h-64 w-2/3 rounded-full bg-accent/20 blur-[120px]"
      />

      <div className="mx-auto max-w-content px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <p className="font-serif text-2xl text-white">Georgy Antony Pious</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/55">
              AI &amp; Data Science student building at the intersection of AI,
              software engineering and real-world problems.
            </p>
            <a
              href="#home"
              onClick={go('home')}
              className="mt-6 inline-flex items-center gap-2 text-sm text-accent transition-colors hover:text-accent-soft"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 19V5M5 12l7-7 7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Back to top
            </a>
          </motion.div>

          {/* navigate */}
          <FooterCol title="Navigate">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={go(s.id)}
                  className="text-white/55 transition-colors hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </FooterCol>

          {/* projects */}
          <FooterCol title="Projects">
            {PROJECTS.map((p) => (
              <li key={p.title}>
                <a
                  href="#projects"
                  onClick={go('projects')}
                  className="text-white/55 transition-colors hover:text-white"
                >
                  {p.title.replace(/ —.*$/, '')}
                </a>
              </li>
            ))}
          </FooterCol>

          {/* elsewhere */}
          <FooterCol title="Elsewhere">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    s.href.startsWith('http') ? 'noreferrer noopener' : undefined
                  }
                  className="text-white/55 transition-colors hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </FooterCol>
        </div>

        {/* giant wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-16 select-none overflow-hidden"
        >
          <p className="whitespace-nowrap font-display text-[15vw] leading-[0.8] tracking-tight text-white/[0.05]">
            GEORGY ANTONY PIOUS
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Georgy Antony Pious. All rights reserved.</span>
          <span>Built with React, Tailwind &amp; Framer Motion.</span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <h3 className="mb-4 text-[0.7rem] uppercase tracking-[0.25em] text-white/40">
        {title}
      </h3>
      <ul className="space-y-2.5 text-sm">{children}</ul>
    </motion.div>
  )
}
