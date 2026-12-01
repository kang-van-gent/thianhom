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

export { DrawSVGPlugin, gsap, ScrollTrigger, SplitText }
