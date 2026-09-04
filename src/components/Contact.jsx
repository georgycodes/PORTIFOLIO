import { motion } from 'framer-motion'
import Reveal from './Reveal'
import HalftoneDots from './HalftoneDots'
import LiquidButton from './LiquidButton'

const EASE = [0.22, 1, 0.36, 1]

const icon = (d) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d={d} />
  </svg>
)

const LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/georgycodes',
    icon: icon(
      'M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.34 9.34 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.35 4.79-4.58 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z',
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/georgy-antony-pious-b5b795266/',
    icon: icon(
      'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z',
    ),
  },
  {
    label: 'Email',
    href: 'mailto:georgyantonypious@gmail.com',
    icon: icon(
      'M2 4h20a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm1.4 2 8.6 6.2L20.6 6H3.4ZM21 7.87l-8.42 6.07a1 1 0 0 1-1.16 0L3 7.87V18h18V7.87Z',
    ),
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mx-auto flex min-h-[80svh] w-full max-w-content flex-col items-center justify-center px-5 py-24 text-center sm:px-8 sm:py-32"
    >
      <HalftoneDots
        size={200}
        className="pointer-events-none absolute -bottom-10 right-0 opacity-40 sm:right-8"
      />

      <Reveal>
        <p className="mb-4 text-[0.7rem] uppercase tracking-[0.4em] text-accent">
          05 — Contact
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <h2
          id="contact-heading"
          className="font-serif text-4xl font-semibold leading-tight text-white sm:text-6xl"
        >
          Let&apos;s build something.
        </h2>
      </Reveal>

      <Reveal delay={0.12}>
        <p className="mx-auto mt-5 max-w-md text-white/55">
          Open to internships, collaborations, hackathon teams, and unreasonably
          ambitious ideas.
        </p>
      </Reveal>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        {LINKS.map((link) => (
          <LiquidButton key={link.label} href={link.href} icon={link.icon}>
            {link.label}
          </LiquidButton>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
        className="mt-8"
      >
        <LiquidButton
          href="/resume.pdf"
          download
          variant="solid"
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        >
          Download Resume
        </LiquidButton>
      </motion.div>
    </section>
  )
}
