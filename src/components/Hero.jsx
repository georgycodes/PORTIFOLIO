import { motion } from 'framer-motion'
import HalftoneDots from './HalftoneDots'

const EASE = [0.22, 1, 0.36, 1]

export default function Hero({ onNavigate }) {
  return (
    <section
      id="home"
      aria-label="Intro"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      {/* Background — cyan glow spilling from the left over a deep blue-black field */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-0"
        style={{
          background: [
            'radial-gradient(115% 85% at 0% 55%, rgba(6,122,160,0.55) 0%, rgba(6,122,160,0) 55%)',
            'radial-gradient(80% 60% at 6% 0%, rgba(15,92,150,0.45) 0%, rgba(15,92,150,0) 60%)',
            'radial-gradient(55% 55% at 100% 100%, rgba(12,150,165,0.40) 0%, rgba(12,150,165,0) 45%)',
            'linear-gradient(115deg, #06202f 0%, #05070d 42%, #04050a 100%)',
          ].join(', '),
        }}
      />
      {/* soft top vignette so the headline reads cleanly */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_-10%,transparent_45%,rgba(0,0,0,0.45)_100%)]"
      />

      {/* Oversized headline, bleeding the full width near the top */}
      <motion.h1
        aria-label="Portfolio"
        initial={{ opacity: 0, y: -28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE }}
        className="pointer-events-none relative z-10 mt-[7vh] select-none text-center font-display uppercase leading-[0.74] tracking-[-0.03em] text-white text-[25vw] sm:mt-[6vh] sm:text-[27vw] lg:text-[27.5vw]"
      >
        Portfolio
      </motion.h1>

      {/* Name + subtitle — desktop: split to the left and right just under the headline */}
      <div className="relative z-30 mx-auto hidden w-full max-w-[1440px] items-baseline justify-between px-[3vw] pt-[3.5vh] lg:flex">
        <motion.p
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          className="font-serif text-2xl tracking-wide text-white xl:text-[1.9rem]"
        >
          Georgy Antony Pious
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
          className="font-serif text-2xl tracking-wide text-white xl:text-[1.9rem]"
        >
          AI&amp;DS Engineering Student
        </motion.p>
      </div>

      {/* Name + subtitle — mobile / tablet: stacked and centred beneath the headline */}
      <div className="relative z-30 mt-3 flex flex-col items-center gap-1 px-6 text-center lg:hidden">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
          className="font-serif text-xl text-white sm:text-2xl"
        >
          Georgy Antony Pious
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
          className="font-serif text-sm uppercase tracking-[0.18em] text-white/70 sm:text-base"
        >
          AI&amp;DS Engineering Student
        </motion.p>
      </div>

      {/* Portrait — centred, grayscale, bleeding off the bottom edge */}
      <motion.div
        initial={{ opacity: 0, y: 44 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: EASE }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center"
      >
        <picture>
          <source srcSet="/photo.webp" type="image/webp" />
          {/* TODO: swap /public/photo.png + /public/photo.webp for an updated portrait if needed */}
          <img
            src="/photo.png"
            alt="Portrait of Georgy Antony Pious"
            className="h-[62vh] w-auto max-w-none object-contain object-bottom brightness-90 contrast-[1.05] grayscale sm:h-[74vh] lg:h-[90vh]"
            style={{ maxHeight: 920 }}
          />
        </picture>
      </motion.div>

      {/* cool tint + bottom fade so the portrait melts into the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#05070d] via-[#05070d]/70 to-transparent"
      />

      {/* Halftone dot-circle accent, bottom-right corner */}
      <HalftoneDots
        size={420}
        className="pointer-events-none absolute -bottom-48 -right-48 z-20 opacity-70"
      />

      {/* Subtle scroll cue */}
      <motion.button
        onClick={() => onNavigate('about')}
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="group absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-1.5 text-white/45 transition-colors hover:text-accent focus:outline-none focus-visible:text-accent"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.3em]">Scroll</span>
        <motion.svg
          width="18"
          height="26"
          viewBox="0 0 20 28"
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M10 2v20M3 15l7 7 7-7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.button>
    </section>
  )
}
