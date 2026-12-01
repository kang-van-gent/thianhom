/** Scroll position to restore when the next page appears. */
export const pendingScroll = { top: 0 }
export const jumpTo = (top: number) => window.scrollTo({ top, behavior: 'instant' })

/** True while the curtain covers the screen. Page intros then wait until it lifts. */
export const curtain = { covering: false }
