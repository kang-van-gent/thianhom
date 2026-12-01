<script setup lang="ts">
defineProps<{ items: { q: string; a: string }[] }>()
const { copy } = useSite()
</script>

<template>
  <div>
    <h2 data-motion="lines">{{ copy.ui.faq }}</h2>
    <div data-motion="group" class="mt-6">
      <details v-for="item in items" :key="item.q" class="border-b border-line">
        <summary class="flex min-h-18 cursor-pointer items-center justify-between gap-5 py-4 font-display text-[1.15rem] font-bold text-heading">
          {{ item.q }}<AnimatedIcon name="chevron" class="faq-chevron transition-transform duration-300" />
        </summary>
        <p class="max-w-[60ch] pb-6">{{ item.a }}</p>
      </details>
    </div>
  </div>
</template>
