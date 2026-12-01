<script setup lang="ts">
import type { SalonImageName } from '~/data/salon'

/** Salon photos as an uneven mosaic (swipe on phones). Each photo opens larger. */
const props = defineProps<{ images: SalonImageName[] }>()
const { copy } = useSite()
const { available, resolve } = useImages()

const shown = computed(() => props.images.filter(available))
// One tall photo, then rows of 7 columns. Each arrangement fills the mosaic without gaps.
const layouts: Record<number, string[]> = {
  3: ['md:col-span-7', 'md:col-span-7'],
  4: ['md:col-span-7', 'md:col-span-3', 'md:col-span-4'],
  5: ['md:col-span-4', 'md:col-span-3', 'md:col-span-3', 'md:col-span-4'],
}
const spanOf = (i: number) => i === 0 ? 'md:col-span-5 md:row-span-2' : layouts[shown.value.length]?.[i - 1]

const dialog = ref<HTMLDialogElement | null>(null)
const current = ref<number | null>(null)
const altText = (i: number) => resolve(shown.value[i]!)?.alt ?? ''

async function open(i: number) {
  current.value = i
  await nextTick()
  // A native dialog keeps keyboard focus inside, closes with Escape and returns focus afterwards.
  dialog.value?.showModal()
}
function step(by: number) {
  if (current.value !== null) current.value = (current.value + by + shown.value.length) % shown.value.length
}
</script>

<template>
  <div>
    <p class="mb-4 flex items-center gap-3 font-semibold text-heading md:hidden">{{ copy.ui.scrollHint }}<AnimatedIcon name="arrow" :size="22" /></p>
    <ul data-motion="photo" class="track relative -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:h-[44rem] md:grid-cols-12 md:grid-rows-2 md:gap-4 md:overflow-visible md:p-0">
      <li v-for="(name, i) in shown" :key="name" class="w-[78%] max-w-88 shrink-0 snap-start md:w-auto md:max-w-none" :class="spanOf(i)">
        <button type="button" class="tap block w-full md:h-full" :aria-label="`${copy.ui.openPhoto}: ${altText(i)}`" @click="open(i)">
          <span class="frame block aspect-[4/5] md:aspect-auto md:h-full"><Pic :name="name" decorative :sizes="i === 0 ? '(min-width: 768px) 42vw, 78vw' : '(min-width: 768px) 33vw, 78vw'" /></span>
        </button>
      </li>
    </ul>

    <dialog
      ref="dialog" class="lightbox m-auto h-dvh max-h-none w-full max-w-none bg-transparent p-4" :aria-label="copy.home.galleryTitle"
      @close="current = null" @click.self="dialog?.close()" @keydown.left="step(-1)" @keydown.right="step(1)"
    >
      <div v-if="current !== null" class="mx-auto flex h-full max-w-[60rem] flex-col justify-center gap-4" @click.self="dialog?.close()">
        <!-- key: each photo is a new element, so the previous photo never shows with the wrong text -->
        <Pic :key="shown[current]" :name="shown[current]!" sizes="(min-width: 960px) 900px, 100vw" class="mx-auto min-h-0 w-auto max-w-full rounded-image !object-contain" />
        <div class="bg-navy flex shrink-0 items-center justify-between gap-2 rounded-image p-2">
          <button type="button" class="flex size-12 shrink-0 items-center justify-center text-heading" :aria-label="copy.ui.previous" @click="step(-1)"><AnimatedIcon name="arrow" class="rotate-180" /></button>
          <p class="text-center text-[0.89rem] leading-snug" aria-live="polite">{{ altText(current) }}</p>
          <button type="button" class="flex size-12 shrink-0 items-center justify-center text-heading" :aria-label="copy.ui.next" @click="step(1)"><AnimatedIcon name="arrow" /></button>
          <button type="button" class="flex size-12 shrink-0 items-center justify-center text-heading" :aria-label="copy.ui.closePhoto" @click="dialog?.close()"><AnimatedIcon name="close" /></button>
        </div>
      </div>
    </dialog>
  </div>
</template>
