<script setup lang="ts">
/** Page transition: a soft cloth rises over the page, then lifts off the next one. */
const root = ref<HTMLElement | null>(null)
const shape = ref<SVGPathElement | null>(null)
const brand = ref<HTMLElement | null>(null)
const edge = { y: 100, bend: 0 }
let timeline: gsap.core.Timeline | undefined

const rise = () => shape.value?.setAttribute('d', `M0 100V${edge.y}Q50 ${edge.y - edge.bend} 100 ${edge.y}V100Z`)
const lift = () => shape.value?.setAttribute('d', `M0 0V${edge.y}Q50 ${edge.y + edge.bend} 100 ${edge.y}V0Z`)

function cover(done: () => void) {
  if (!canAnimate()) return done()
  timeline?.kill()
  curtain.covering = true
  smoothScroll.lenis?.stop()
  Object.assign(edge, { y: 100, bend: 0 })
  rise()
  gsap.set(root.value, { autoAlpha: 1 })
  timeline = gsap.timeline({ onComplete: done })
    .to(edge, { y: 0, duration: 0.6, ease: 'power3.inOut', onUpdate: rise }, 0)
    .to(edge, { keyframes: { bend: [0, 26, 0] }, duration: 0.6, ease: 'sine.inOut' }, 0)
    .fromTo(brand.value, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.28)
    .fromTo(brand.value!.querySelector('path'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.5, ease: 'power2.inOut' }, 0.32)
}

function reveal(done: () => void) {
  smoothScroll.lenis?.start()
  if (!curtain.covering) return done()
  timeline?.kill()
  Object.assign(edge, { y: 100, bend: 0 })
  lift()
  timeline = gsap.timeline({
    onComplete() {
      gsap.set(root.value, { autoAlpha: 0 })
      curtain.covering = false
      done()
    },
  })
    .to(brand.value, { autoAlpha: 0, y: -20, duration: 0.25, ease: 'power2.in' }, 0.08)
    .to(edge, { y: 0, duration: 0.7, ease: 'power3.inOut', onUpdate: lift }, 0.14)
    .to(edge, { keyframes: { bend: [0, 22, 0] }, duration: 0.7, ease: 'sine.inOut' }, 0.14)
}

defineExpose({ cover, reveal })
onUnmounted(() => timeline?.kill())
</script>

<template>
  <div ref="root" class="invisible fixed inset-0 z-50" aria-hidden="true">
    <svg class="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none"><path ref="shape" fill="var(--color-mist)" /></svg>
    <div ref="brand" class="absolute inset-0 flex flex-col items-center justify-center text-navy">
      <span class="font-display text-[2.4rem] font-extrabold tracking-tight">Thianhom</span>
      <svg width="190" height="30" viewBox="0 0 190 30" fill="none"><path d="M4 18C40 2 62 28 96 15S152 4 186 14" stroke="var(--color-sage)" stroke-width="3" stroke-linecap="round" /></svg>
    </div>
  </div>
</template>
