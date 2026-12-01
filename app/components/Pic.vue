<script setup lang="ts">
import media from '~/data/media.json'

const props = withDefaults(defineProps<{
  name: string
  sizes?: string
  eager?: boolean
  /** Load now, without the top priority that `eager` gives. */
  preload?: boolean
  /** Use for pictures that add no information, such as backgrounds. */
  decorative?: boolean
}>(), { sizes: '(min-width: 1024px) 50vw, 100vw' })

const { copy } = useSite()
const image = computed(() => (media as Record<string, { w: number; h: number; sizes: number[] }>)[props.name]!)
const url = (width: number) => `/images/${props.name}-${width}.webp`
</script>

<template>
  <img
    :src="url(image.sizes[Math.min(1, image.sizes.length - 1)]!)"
    :srcset="image.sizes.map(w => `${url(w)} ${w}w`).join(', ')"
    :sizes="sizes"
    :width="image.w"
    :height="image.h"
    :alt="decorative ? '' : (copy.alt[name] ?? '')"
    :loading="eager || preload ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    decoding="async"
  >
</template>
