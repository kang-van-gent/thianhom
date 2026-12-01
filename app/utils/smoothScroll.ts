import type Lenis from 'lenis'

/** The active smooth scroller. Stays null on touch screens and with reduced motion. */
export const smoothScroll: { lenis: Lenis | null } = { lenis: null }

export function jumpTo(top: number) {
  if (smoothScroll.lenis) smoothScroll.lenis.scrollTo(top, { immediate: true, force: true })
  else window.scrollTo({ top, behavior: 'instant' })
}
