import type { Ref } from 'vue'

/**
 * All scroll motion for a page. Add one of these to an element:
 *
 *   data-motion="reveal"    fades up as it enters, and back out when scrolling up
 *   data-motion="group"     the same for its children, one after another
 *   data-motion="lines"     heading appears line by line
 *   data-motion="clip"      picture frame opens
 *   data-motion="parallax"  picture drifts inside its frame
 *   data-motion="sheet"     section widens as it slides over the previous one
 *   data-motion="outro"     content settles back as its section leaves
 *   data-motion="expand"    picture grows to full width
 *   data-motion="thread"    SVG line draws itself, followed by its points
 *   data-motion="stack"     sticky cards step back under the next card
 *   data-motion="hscroll"   pinned sideways gallery (large screens)
 */
export function usePageMotion(root: Ref<HTMLElement | null>, locale: Locale) {
  let mm: gsap.MatchMedia | undefined

  onMounted(() => {
    const el = root.value
    if (!el) return
    const introDelay = curtain.covering ? 0.45 : 0.1

    mm = gsap.matchMedia(el)
    mm.add({ motion: MOTION_OK, large: '(min-width: 1024px) and (min-height: 700px)' }, (context) => {
      const { motion, large } = context.conditions as { motion: boolean; large: boolean }
      if (!motion) return

      // Anything on the first screen plays straight away, so the call button never waits for a scroll.
      const onFirstScreen = (node: Element) => node.getBoundingClientRect().top + window.scrollY < window.innerHeight
      const enter = (trigger: Element): ScrollTrigger.Vars | undefined =>
        onFirstScreen(trigger) ? undefined : { trigger, start: 'top 87%', toggleActions: 'play none none reverse' }
      const delayFor = (node: Element) => (onFirstScreen(node) ? introDelay : 0)
      const fadeUp = (targets: gsap.TweenTarget, trigger: Element, stagger = 0) =>
        gsap.from(targets, { y: 36, autoAlpha: 0, stagger, delay: delayFor(trigger), scrollTrigger: enter(trigger) })

      const effects: Record<string, (node: HTMLElement) => void> = {
        reveal: node => void fadeUp(node, node),
        group: node => void fadeUp([...node.children], node, Math.min(0.1, 0.45 / node.children.length)),
        lines: (node) => {
          // Thai has no spaces between words, so splitting it would break line wrapping.
          if (locale === 'th') return void fadeUp(node, node)
          const delay = delayFor(node)
          SplitText.create(node, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'pb-[0.12em] -mb-[0.12em]',
            autoSplit: true,
            onSplit: self => gsap.from(self.lines, { yPercent: 105, duration: 1, stagger: 0.09, delay, scrollTrigger: enter(node) }),
          })
        },
        clip: node => void gsap.fromTo(node,
          { autoAlpha: 0, clipPath: 'inset(14% 10% 14% 10% round 2.2rem)' },
          { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0% round 1.1rem)', duration: 1.2, delay: delayFor(node), scrollTrigger: enter(node) }),
        parallax: node => void gsap.fromTo(node, { yPercent: -5, scale: 1.12 }, {
          yPercent: 5, scale: 1.12, ease: 'none',
          scrollTrigger: { trigger: node.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true },
        }),
        sheet: node => void gsap.fromTo(node, { clipPath: 'inset(0% 4% 0% 4% round 4rem 4rem 0rem 0rem)' }, {
          clipPath: 'inset(0% 0% 0% 0% round 2.25rem 2.25rem 0rem 0rem)', ease: 'none',
          scrollTrigger: { trigger: node, start: 'top bottom', end: 'top 45%', scrub: true },
        }),
        outro: node => void gsap.fromTo(node, { y: 0, scale: 1, opacity: 1 }, {
          y: -40, scale: 0.96, opacity: 0.2, ease: 'none', transformOrigin: '50% 100%', immediateRender: false,
          scrollTrigger: { trigger: node, start: 'bottom 38%', end: 'bottom top', scrub: 0.4 },
        }),
        expand: node => void gsap.fromTo(node, { clipPath: 'inset(8% 12% 8% 12% round 2.5rem)' }, {
          clipPath: 'inset(0% 0% 0% 0% round 0rem)', ease: 'none',
          scrollTrigger: { trigger: node, start: 'top 90%', end: 'top 15%', scrub: 0.5 },
        }),
        thread: (node) => {
          const points = node.querySelectorAll('circle')
          gsap.timeline({ scrollTrigger: { trigger: node, start: 'top 80%', end: 'bottom 55%', scrub: 0.8 } })
            .fromTo(node.querySelectorAll('path'), { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', duration: 1 })
            .fromTo(points, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.1, stagger: 1 / (points.length + 1), ease: 'back.out(2)' }, 1 / (points.length + 1))
        },
        stack: (node) => {
          if (!large) return
          const cards = [...node.children] as HTMLElement[]
          cards.slice(0, -1).forEach((card, i) => {
            gsap.to(card.firstElementChild, {
              scale: 0.94, ease: 'none', transformOrigin: '50% 0%',
              scrollTrigger: { trigger: cards[i + 1]!, start: 'top 85%', end: 'top 20%', scrub: true },
            })
          })
        },
        hscroll: (node) => {
          if (!large) return
          const track = node.querySelector<HTMLElement>('.track')!
          const distance = () => Math.max(0, track.scrollWidth - node.clientWidth)
          gsap.set(track, { overflow: 'visible' })
          gsap.to(track, {
            x: () => -distance(), ease: 'none',
            scrollTrigger: { trigger: node, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
          })
        },
      }

      // querySelectorAll returns elements top to bottom, which is the order pinned sections need.
      el.querySelectorAll<HTMLElement>('[data-motion]').forEach(node => effects[node.dataset.motion!]?.(node))
    })

    document.documentElement.classList.remove('motion-pending')
    ScrollTrigger.refresh()
    document.fonts.ready.then(() => { if (root.value) ScrollTrigger.refresh() })
  })

  onUnmounted(() => mm?.revert())
}
