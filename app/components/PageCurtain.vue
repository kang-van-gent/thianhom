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
  Object.assign(edge, { y: 100, bend: 0 })
  rise()
  gsap.set(root.value, { autoAlpha: 1 })
  timeline = gsap.timeline({ onComplete: done })
    .to(edge, { y: 0, duration: 0.42, ease: 'power3.inOut', onUpdate: rise }, 0)
    .to(edge, { keyframes: { bend: [0, 26, 0] }, duration: 0.42, ease: 'sine.inOut' }, 0)
    .fromTo(brand.value, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 0.18)
    .fromTo(brand.value!.querySelector('path'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.28, ease: 'power2.inOut' }, 0.2)
}

function reveal(done: () => void) {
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
    .to(brand.value, { autoAlpha: 0, y: -20, duration: 0.16, ease: 'power2.in' }, 0)
    .to(edge, { y: 0, duration: 0.5, ease: 'power3.inOut', onUpdate: lift }, 0.08)
    .to(edge, { keyframes: { bend: [0, 22, 0] }, duration: 0.5, ease: 'sine.inOut' }, 0.08)
}

defineExpose({ cover, reveal })
onUnmounted(() => timeline?.kill())
</script>

<template>
  <div ref="root" class="invisible fixed inset-0 z-50" aria-hidden="true">
    <svg class="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none"><path ref="shape" fill="var(--color-navy)" /></svg>
    <div ref="brand" class="absolute inset-0 flex flex-col items-center justify-center text-heading">
      <img src="/brand/logo-mark.svg" alt="" width="972" height="1076" class="mb-2 h-24 w-auto">
      <span class="wordmark text-[3.4rem]">Thianhom</span>
      <svg width="190" height="30" viewBox="0 0 190 30" fill="none"><path d="M4 18C40 2 62 28 96 15S152 4 186 14" stroke="var(--color-gold)" stroke-width="3" stroke-linecap="round" /></svg>
    </div>
  </div>
</template>
