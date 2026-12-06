<script setup lang="ts">
/**
 * Google rating and reviews.
 * - `home`: a section with three reviews and a link to the reviews page. It stays hidden until reviews arrive.
 * - otherwise: every review Google returns (at most 5), with a loading and an error message.
 */
const props = defineProps<{ home?: boolean }>()
const { copy, locale, business, pathFor } = useSite()
const { data, status } = useGoogleReviews()

const reviews = computed(() => data.value?.reviews.slice(0, props.home ? 3 : undefined) ?? [])
const rating = computed(() => data.value?.rating?.toLocaleString(LANGUAGE_TAG[locale.value], { minimumFractionDigits: 1, maximumFractionDigits: 1 }))
const count = computed(() => copy.value.reviews.count.replace('{n}', (data.value?.count ?? 0).toLocaleString(LANGUAGE_TAG[locale.value])))
</script>

<template>
  <section v-if="!home || reviews.length" class="section" :class="{ 'pt-10 md:pt-14': !home }">
    <div class="wrap">
      <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div class="max-w-[44rem]">
          <h2 v-if="home">{{ copy.reviews.title }}</h2>
          <!-- The rating Google shows for the salon -->
          <p v-if="data?.rating" class="flex flex-wrap items-center gap-x-4 gap-y-1" :class="{ 'mt-5': home }">
            <span class="font-display text-[2.6rem] leading-none font-semibold text-heading">{{ rating }}</span>
            <span class="flex flex-col gap-1">
              <ReviewStars :rating="data.rating" :size="22" />
              <span class="text-muted">{{ copy.reviews.outOf }} · {{ count }}</span>
            </span>
          </p>
        </div>
        <ArrowLink v-if="home" :to="pathFor('reviews')">{{ copy.reviews.all }}</ArrowLink>
      </div>

      <p v-if="!home && status === 'pending'" class="mt-10 text-muted" role="status">{{ copy.reviews.loading }}</p>
      <p v-else-if="!home && !reviews.length && status !== 'idle'" class="mt-10 max-w-[60ch]" role="status">{{ copy.reviews.error }}</p>

      <ul v-if="reviews.length" class="mt-8 grid gap-x-6 gap-y-10 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
        <li v-for="review in reviews" :key="review.author + review.publishTime"><ReviewCard :review="review" :short="home" /></li>
      </ul>

      <div v-if="!home || data" class="mt-8 flex flex-wrap items-center gap-x-8 md:mt-10">
        <ArrowLink :to="data?.url ?? business.directionsUrl" external>{{ copy.reviews.more }}</ArrowLink>
        <ArrowLink v-if="data?.writeUrl" :to="data.writeUrl" external>{{ copy.reviews.write }}</ArrowLink>
      </div>
      <p v-if="data" class="caption max-w-[65ch]">
        <template v-if="!home">{{ copy.reviews.note }} </template>{{ copy.reviews.source }}
      </p>
    </div>
  </section>
</template>
