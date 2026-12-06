<script setup lang="ts">
import type { GoogleReview } from '~~/shared/reviews'

/** One Google review. `short` cuts long texts off after a few lines (home page). */
defineProps<{ review: GoogleReview; short?: boolean }>()
const { copy } = useSite()
</script>

<template>
  <figure class="flex h-full flex-col border-t border-line pt-6">
    <ReviewStars :rating="review.rating" />
    <blockquote class="mt-4 grow">
      <p class="whitespace-pre-line text-ink" :class="{ 'line-clamp-6': short }">{{ review.text }}</p>
    </blockquote>
    <figcaption class="mt-5 text-[0.95rem]">
      <a v-if="review.authorUrl" :href="review.authorUrl" target="_blank" rel="noopener nofollow" class="font-semibold text-heading underline-offset-4 hover:underline">{{ review.author }}<span class="sr-only"> {{ copy.ui.newTab }}</span></a>
      <span v-else class="font-semibold text-heading">{{ review.author }}</span>
      <span class="block text-muted">
        <time v-if="review.when" :datetime="review.publishTime">{{ review.when }}</time>
        <template v-if="review.translated"> · {{ copy.reviews.translated }}</template>
      </span>
    </figcaption>
  </figure>
</template>
