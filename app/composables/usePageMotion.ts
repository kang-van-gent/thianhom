import type { Ref } from 'vue'

/**
 * Scroll motion for a page. Every effect uses `scrub: true`: it follows the scroll position
 * exactly, stops when scrolling stops and runs backwards when scrolling up.
 * Add one of these to an element:
 *
 *   data-motion="reveal"  fades up as it enters
 *   data-motion="group"   the same for each child
 *   data-motion="lines"   heading appears line by line
 *   data-motion="photo"   picture settles into its frame
 *   data-motion="hero"    hero video or picture grows slowly as it leaves the screen
 *   data-motion="backdrop" section background slowly settles as it passes
 *   data-motion="outro"   content fades as its section leaves the screen
 *
 * Icons do the same in AnimatedIcon.vue.
 */
export function usePageMotion(root: Ref<HTMLElement | null>, locale: Locale) {
  let mm: gsap.MatchMedia | undefined

  onMounted(() => {
    const el = root.value
    if (!el) return

    mm = gsap.matchMedia(el)
    mm.add({ motion: MOTION_OK, compact: '(max-width: 767px)' }, (context) => {
      const { motion, compact } = context.conditions as { motion: boolean; compact: boolean }
      if (!motion) return

      // Opacity only, never `autoAlpha`: hidden elements can't be reached with the keyboard.
      const fadeUp = (target: Element, delay = 0) => {
        if (onFirstScreen(target)) return
        gsap.fromTo(target, { y: compact ? 28 : 48, opacity: 0 }, { y: 0, opacity: 1, ease: 'none', scrollTrigger: scrubIn(target, delay) })
      }

      const effects: Record<string, (node: HTMLElement) => void> = {
        reveal: node => fadeUp(node),
        // Each child follows its own position. Items in the same row start slightly after each other.
        group: node => [...node.children].forEach((child, i) => fadeUp(child, compact ? 0 : (i % 3) * 3)),
        lines: (node) => {
          if (onFirstScreen(node)) return
          // Thai has no spaces between words, so splitting it would break line wrapping.
          if (locale === 'th') return fadeUp(node)
          SplitText.create(node, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'pb-[0.14em] -mb-[0.14em]',
            autoSplit: true,
            onSplit: self => gsap.fromTo(self.lines, { yPercent: 105 }, { yPercent: 0, stagger: 0.2, ease: 'none', scrollTrigger: scrubIn(node) }),
          })
        },
        photo: (node) => {
          const pictures = node.querySelectorAll('img')
          // A picture on the first screen starts as it is and grows slightly as it leaves.
          if (onFirstScreen(node)) {
            gsap.fromTo(pictures, { scale: 1 }, { scale: 1.08, ease: 'none', scrollTrigger: { trigger: node, start: 'clamp(top top)', end: 'bottom top', scrub: true } })
          }
          else {
            gsap.fromTo(pictures, { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: node, start: 'clamp(top bottom)', end: 'clamp(top 25%)', scrub: true } })
          }
        },
        hero: node => void gsap.fromTo(node, { scale: 1 }, {
          scale: 1.12, ease: 'none',
          scrollTrigger: { trigger: node, start: 'clamp(top top)', end: 'bottom top', scrub: true },
        }),
        backdrop: (node) => {
          // On the first screen it starts as it is, so the picture doesn't jump when the page loads.
          if (onFirstScreen(node)) return effects.hero!(node)
          gsap.fromTo(node, { scale: 1.14 }, {
            scale: 1, ease: 'none',
            scrollTrigger: { trigger: node, start: 'clamp(top bottom)', end: 'clamp(bottom top)', scrub: true },
          })
        },
        outro: node => void gsap.fromTo(node, { opacity: 1 }, {
          opacity: compact ? 0.5 : 0.3, ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: node, start: compact ? 'bottom 22%' : 'bottom 30%', end: 'bottom top', scrub: true },
        }),
      }
      el.querySelectorAll<HTMLElement>('[data-motion]').forEach(node => effects[node.dataset.motion!]?.(node))
    })

    ScrollTrigger.refresh()
    document.fonts.ready.then(() => { if (root.value) ScrollTrigger.refresh() })
  })

  onUnmounted(() => mm?.revert())
}
