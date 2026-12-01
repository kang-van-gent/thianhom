<script setup lang="ts">
const { copy } = useSite()
const root = ref<HTMLElement | null>(null)
// Lazy loading starts too late for pictures that sit off-screen to the side,
// so load them all as the section gets close.
const near = ref(false)
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    near.value = true
    observer?.disconnect()
  }, { rootMargin: '1200px 0px' })
  if (root.value) observer.observe(root.value)
})
onUnmounted(() => observer?.disconnect())

const pictures = [
  { image: 'watpho-figures', shape: 'aspect-[4/3]' },
  { image: 'mural-court', shape: 'aspect-[4/3]' },
  { image: 'silk-ikat', shape: 'aspect-[4/3]' },
  { image: 'benjarong', shape: 'aspect-square' },
  { image: 'lotus-pink', shape: 'aspect-[4/3]' },
]
</script>

<template>
  <section ref="root" class="relative -mt-9 rounded-t-sheet bg-navy-soft">
    <div data-motion="hscroll" class="overflow-clip py-16 tall:flex tall:h-screen tall:items-center tall:py-0 tall:pt-20">
      <div class="track flex snap-x scroll-px-5 gap-5 overflow-x-auto px-5 pb-5 md:px-8 lg:items-center lg:gap-12 lg:pb-0 tall:snap-none tall:pl-[max(2rem,calc((100vw-1240px)/2+2rem))]" tabindex="0" role="region" :aria-label="copy.home.artTitle">
        <div class="w-[82vw] shrink-0 snap-start self-center sm:w-96 lg:w-[30rem] lg:pr-6">
          <h2>{{ copy.home.artTitle }}</h2>
          <p class="mt-5 text-[1.15rem]">{{ copy.home.artText }}</p>
          <p class="mt-5 flex items-center gap-3 font-semibold text-candle tall:hidden">{{ copy.ui.scrollHint }}<AnimatedIcon name="arrow" /></p>
        </div>
        <figure v-for="(picture, i) in pictures" :key="picture.image" class="w-max max-w-[82vw] shrink-0 snap-start">
          <div class="frame h-64 sm:h-80 lg:h-[min(54vh,32rem)]" :class="picture.shape"><Pic :name="picture.image" :preload="near" sizes="(min-width: 1024px) 45vw, 82vw" /></div>
          <figcaption class="mt-4 w-0 min-w-full">
            <strong class="font-display text-[1.25rem]">{{ copy.home.art[i]!.title }}</strong>
            <span class="mt-1 block">{{ copy.home.art[i]!.text }}</span>
          </figcaption>
        </figure>
        <div class="w-px shrink-0 lg:w-8" aria-hidden="true" />
      </div>
    </div>
  </section>
</template>
