<script setup lang="ts">
defineProps<{ title?: string; text?: string }>()
const { copy, business, locale } = useSite()
</script>

<template>
  <section data-motion="sheet" class="section sheet overflow-clip bg-navy-soft">
    <SenThread shape="arc" class="absolute -right-10 bottom-0 hidden w-[34rem] text-mist/50 lg:block" />
    <div class="wrap relative">
      <h2 data-motion="lines" class="h1 max-w-[18ch]">{{ title ?? copy.home.ctaTitle }}</h2>
      <p data-motion="reveal" class="mt-5 text-[1.2rem]">{{ text ?? copy.home.ctaText }}</p>
      <div data-motion="reveal" class="mt-9"><CallButton /></div>
      <p data-motion="reveal" class="mt-8 flex items-center gap-3"><AnimatedIcon name="pin" class="text-candle" />{{ business.street }}, {{ business.postalCode }} {{ business.city[locale] }}</p>
    </div>
  </section>
</template>
