<script setup lang="ts">
/**
 * Photo behind a whole section, darkened where the text sits.
 * Put it first in a <section class="on-photo">. If the photo can't be shown, the section's own colour remains.
 */
const props = withDefaults(defineProps<{
  image: string
  /** Where the text sits on wide screens. */
  text?: 'left' | 'right'
  /**
   * `tall`: on smaller screens the photo shows above the text. Add the `photo-space` class to the text's wrapper.
   * `band`: on smaller screens the whole photo is darkened.
   */
  layout?: 'tall' | 'band'
  /** Only for the first section of a page. */
  eager?: boolean
  /** Replaces the standard label on stock photos. */
  caption?: string
}>(), { text: 'left', layout: 'band' })

const { copy } = useSite()
const { isStock } = useImages()
const note = computed(() => props.caption ?? (isStock(props.image) ? copy.value.ui.stock : ''))
</script>

<template>
  <div class="absolute inset-0 -z-10 overflow-hidden">
    <div data-motion="backdrop" class="absolute inset-0" :class="{ 'photo-top': layout === 'tall' }"><Pic :name="image" decorative :eager="eager" sizes="100vw" class="h-full w-full object-cover" /></div>
    <div class="photo-shade absolute inset-0" :class="[`shade-${text}`, `shade-${layout}`]" />
    <p v-if="note" class="absolute bottom-3 rounded-button bg-night px-3 py-1 text-[0.89rem]" :class="text === 'left' ? 'right-4' : 'left-4'">{{ note }}</p>
  </div>
</template>
