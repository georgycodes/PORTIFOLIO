import Reveal from './Reveal'

/**
 * Shared section header: an oversized display-font "ghost" word bleeding
 * large in the background, with a kicker + League Spartan title in front.
 */
export default function SectionHeading({ ghost, kicker, title, id }) {
  return (
    <div className="relative mb-12 sm:mb-16">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-0 -z-10 select-none font-display uppercase leading-none text-white/[0.045] text-[16vw] sm:-top-14 lg:text-[11vw]"
      >
        {ghost}
      </span>

      <Reveal>
        {kicker && (
          <p className="mb-3 text-[0.7rem] uppercase tracking-[0.35em] text-accent">
            {kicker}
          </p>
        )}
        <h2
          id={id ? `${id}-heading` : undefined}
          className="font-spartan text-4xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl"
        >
          {title}
        </h2>
        <div className="mt-5 h-px w-16 bg-accent/60" />
      </Reveal>
    </div>
  )
}
