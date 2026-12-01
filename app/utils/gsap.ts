import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin)
  gsap.defaults({ ease: 'power3.out', duration: 0.9 })
  // Mobile address bars resize the viewport while scrolling. Ignore that to avoid jumps.
  ScrollTrigger.config({ ignoreMobileResize: true })
}

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const canAnimate = () => import.meta.client && window.matchMedia(MOTION_OK).matches

/** Already on screen when the page opens. These start fully visible: with scrub, they would stay half-hidden until you scroll. */
export const onFirstScreen = (node: Element) => node.getBoundingClientRect().top + window.scrollY < window.innerHeight

/**
 * Entrance settings. `clamp()` keeps the start and end within the page, so elements at the
 * very bottom always finish. Everything is fully visible in the lower part of the screen.
 */
export const scrubIn = (trigger: Element, delay = 0): ScrollTrigger.Vars =>
  ({ trigger, start: `clamp(top ${98 - delay}%)`, end: `clamp(top ${74 - delay}%)`, scrub: true })

export { DrawSVGPlugin, gsap, ScrollTrigger, SplitText }
