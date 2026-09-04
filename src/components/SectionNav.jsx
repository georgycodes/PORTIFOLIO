import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SECTIONS } from '../data/sections'

/**
 * Floating quick-nav: a small button bottom-right that expands into a
 * menu of all six sections. Clicking a name smooth-scrolls there and
 * collapses the menu. The in-view section is highlighted (scroll-spy).
 */
export default function SectionNav({ activeId, onNavigate }) {
  const [open, setOpen] = useState(false)

  // Close on Escape for keyboard users.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">
      <AnimatePresence>
        {open && (
          <motion.ul
            key="menu"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-64 overflow-hidden rounded-2xl border border-white/10 bg-base-800/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-md"
          >
            {SECTIONS.map((section) => {
              const isActive = activeId === section.id
              return (
                <li key={section.id}>
                  <button
                    onClick={() => {
                      onNavigate(section.id)
                      setOpen(false)
                    }}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? 'bg-accent/10 text-accent'
                        : 'text-white/60 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                        isActive ? 'bg-accent' : 'bg-white/25'
                      }`}
                    />
                    {section.label}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={open ? 'Close section menu' : 'Open section menu'}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-base-800/90 text-accent shadow-lg shadow-black/50 backdrop-blur transition-colors hover:border-accent hover:bg-accent hover:text-base-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base-900"
      >
        <motion.span
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.2 }}
          className="block"
        >
          {open ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </motion.span>
      </button>
    </div>
  )
}
