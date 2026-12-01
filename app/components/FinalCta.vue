<script setup lang="ts">
defineProps<{ title?: string; text?: string }>()
const { copy, business, locale } = useSite()
</script>

<template>
  <section class="on-photo section bg-navy-soft lg:!py-36">
    <SectionBackground image="bowls" layout="tall" />
    <div class="wrap photo-space max-lg:pb-8">
      <div class="max-w-[31rem]">
        <h2 data-motion="lines">{{ title ?? copy.home.ctaTitle }}</h2>
        <p data-motion="reveal" class="lead mt-5">{{ text ?? copy.home.ctaText }}</p>
        <div data-motion="reveal" class="mt-8" data-final-call><CallButton /></div>
        <p data-motion="reveal" class="mt-6">{{ business.street }}, {{ business.postalCode }} {{ business.city[locale] }}</p>
      </div>
    </div>
  </section>
</template>
