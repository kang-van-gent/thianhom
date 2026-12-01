<script setup lang="ts">
/** First section of every page except Home: a photo fills the background. */
withDefaults(defineProps<{
  title: string
  text?: string
  image: string
  crumbs: { label: string; to?: string }[]
  caption?: string
  /** A lower version without a call button, for information pages. */
  compact?: boolean
}>(), { text: '', caption: undefined })
</script>

<template>
  <section class="on-photo page-hero section short:!py-5 lg:flex lg:items-center" :class="compact ? 'lg:min-h-[24rem]' : 'lg:min-h-[min(calc(100svh-85px),46rem)]'">
    <SectionBackground :image="image" layout="tall" :caption="caption" eager />
    <div data-motion="outro" class="wrap photo-space" :class="{ 'max-lg:pb-6': !compact }">
      <div class="max-w-[32rem]">
        <Breadcrumbs :items="crumbs" />
        <h1 data-motion="lines" class="mt-3 md:mt-5 short:max-lg:!mt-1 short:max-lg:!text-[1.6rem]" :class="compact ? '!text-[clamp(2rem,3.4vw,2.7rem)]' : '!text-[clamp(2rem,3.7vw,3rem)]'">{{ title }}</h1>
        <p v-if="text" data-motion="reveal" class="lead mt-4 max-w-[36ch] md:mt-5 short:max-lg:!mt-2 short:max-lg:!text-base">{{ text }}</p>
        <div v-if="!compact" data-motion="reveal" class="mt-6 md:mt-7 short:max-lg:!mt-3"><CallButton /></div>
      </div>
    </div>
  </section>
</template>
