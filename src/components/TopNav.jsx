import { SECTIONS } from '../data/sections'

/**
 * Slim fixed top bar. Shows the name and — on md+ screens — the section
 * links, with the in-view section highlighted via scroll-spy.
 */
export default function TopNav({ activeId, onNavigate }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-base-900/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-content items-center justify-between px-5 py-3 sm:px-8">
        <button
          onClick={() => onNavigate('home')}
          className="font-serif text-sm tracking-wide text-white/90 transition-colors hover:text-accent focus:outline-none focus-visible:text-accent"
        >
          Georgy Antony Pious
        </button>

        <ul className="hidden items-center gap-7 md:flex">
          {SECTIONS.slice(1).map((section) => (
            <li key={section.id}>
              <button
                onClick={() => onNavigate(section.id)}
                aria-current={activeId === section.id ? 'true' : undefined}
                className={`text-[0.7rem] uppercase tracking-[0.2em] transition-colors focus:outline-none focus-visible:text-accent ${
                  activeId === section.id
                    ? 'text-accent'
                    : 'text-white/45 hover:text-white'
                }`}
              >
                {section.short}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
