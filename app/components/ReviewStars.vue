<script setup lang="ts">
/** Five stars, filled up to the rating (4.6 fills four and a bit). */
const props = withDefaults(defineProps<{ rating: number; size?: number }>(), { size: 18 })
const { copy, locale } = useSite()
const label = computed(() => copy.value.reviews.stars.replace('{n}', props.rating.toLocaleString(LANGUAGE_TAG[locale.value], { maximumFractionDigits: 1 })))
const star = 'M12 2.5l2.94 6.1 6.56.86-4.8 4.6 1.2 6.54L12 17.4l-5.9 3.2 1.2-6.54-4.8-4.6 6.56-.86z'
</script>

<template>
  <span role="img" :aria-label="label" class="relative inline-flex shrink-0 align-middle">
    <span class="flex text-control" aria-hidden="true">
      <svg v-for="i in 5" :key="i" :width="size" :height="size" viewBox="0 0 24 24" fill="currentColor"><path :d="star" /></svg>
    </span>
    <span class="absolute inset-y-0 left-0 flex overflow-hidden text-gold" :style="{ width: `${Math.max(0, Math.min(5, rating)) * 20}%` }" aria-hidden="true">
      <svg v-for="i in 5" :key="i" :width="size" :height="size" viewBox="0 0 24 24" fill="currentColor" class="shrink-0"><path :d="star" /></svg>
    </span>
  </span>
</template>
