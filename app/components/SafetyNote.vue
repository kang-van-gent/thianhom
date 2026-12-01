<script setup lang="ts">
defineProps<{ short?: boolean }>()
const { copy } = useSite()
</script>

<template>
  <aside data-motion="reveal" data-icon-host class="flex flex-col gap-4 rounded-card bg-candle-soft p-6 sm:flex-row md:gap-6 md:p-9">
    <AnimatedIcon name="shield" :size="36" class="text-heading" />
    <div class="max-w-[68ch] space-y-3">
      <h2 class="!text-[1.35rem]">{{ copy.ui.safetyTitle }}</h2>
      <p>{{ copy.ui.safety }}</p>
      <template v-if="!short"><p>{{ copy.ui.suitability }}</p><p><strong>{{ copy.ui.urgent }}</strong></p></template>
    </div>
  </aside>
</template>
