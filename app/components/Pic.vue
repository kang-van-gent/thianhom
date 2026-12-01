<script setup lang="ts">
// Classes and other attributes belong on the <img>, not on <picture>.
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  /** A salon photo from data/salon.ts, or a stock photo from data/media.json. */
  name: string
  sizes?: string
  /** Only for the main picture at the top of the page. */
  eager?: boolean
  /** For pictures that repeat nearby text. */
  decorative?: boolean
}>(), { sizes: '(min-width: 1024px) 50vw, 100vw' })

const { resolve } = useImages()
const image = computed(() => resolve(props.name))
const url = (width: number, type = 'webp') => `/images/${image.value!.file}-${width}.${type}`
const srcset = (type: string) => image.value!.media.sizes.map(w => `${url(w, type)} ${w}w`).join(', ')
</script>

<template>
  <picture v-if="image" class="contents">
  <source type="image/avif" :srcset="srcset('avif')" :sizes="sizes">
  <img
    v-bind="$attrs"
    :src="url(image.media.sizes[Math.min(1, image.media.sizes.length - 1)]!)"
    :srcset="srcset('webp')"
    :sizes="sizes"
    :width="image.media.w"
    :height="image.media.h"
    :alt="decorative ? '' : image.alt"
    :style="{ objectPosition: image.focus }"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    decoding="async"
  >
  </picture>
</template>
