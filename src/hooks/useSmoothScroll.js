import { useCallback } from 'react'

/**
 * Returns a callback that smooth-scrolls a section id into view and
 * updates the URL hash without a jump.
 */
export default function useSmoothScroll() {
  return useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    el.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    })

    if (history.replaceState) {
      history.replaceState(null, '', id === 'home' ? ' ' : `#${id}`)
    }
  }, [])
}
