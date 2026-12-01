import Lenis from 'lenis'

/** Gentle smooth scrolling for mouse and trackpad. Touch screens keep native scrolling. */
export default defineNuxtPlugin(() => {
  const query = window.matchMedia(`${MOTION_OK} and (pointer: fine)`)
  const tick = (time: number) => smoothScroll.lenis?.raf(time * 1000)

  function update() {
    if (query.matches && !smoothScroll.lenis) {
      const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.95 })
      lenis.on('scroll', ScrollTrigger.update)
      smoothScroll.lenis = lenis
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
    }
    else if (!query.matches && smoothScroll.lenis) {
      gsap.ticker.remove(tick)
      smoothScroll.lenis.destroy()
      smoothScroll.lenis = null
    }
  }
  update()
  query.addEventListener('change', update)
})
