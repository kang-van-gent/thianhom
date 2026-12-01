<script setup lang="ts">
defineProps<{ items: { q: string; a: string }[] }>()
const { copy } = useSite()
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-[0.7fr_1fr] lg:gap-14">
    <h2 data-motion="lines">{{ copy.ui.faq }}</h2>
    <div data-motion="group" class="border-t border-line">
      <details v-for="item in items" :key="item.q" class="border-b border-line">
        <summary class="flex min-h-17 cursor-pointer items-center justify-between gap-5 py-4 font-display text-[1.12rem] font-semibold text-heading">
          {{ item.q }}<AnimatedIcon name="chevron" class="faq-chevron transition-transform duration-200" />
        </summary>
        <p class="max-w-[60ch] pb-6">{{ item.a }}</p>
      </details>
    </div>
  </div>
</template>
