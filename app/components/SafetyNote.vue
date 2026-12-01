<script setup lang="ts">
defineProps<{ short?: boolean }>()
const { copy } = useSite()
</script>

<template>
  <aside data-motion="reveal" class="border-l-4 border-sand pl-5 md:pl-8">
    <div class="max-w-[66ch] space-y-3">
      <h2 class="!text-[1.35rem]">{{ copy.ui.safetyTitle }}</h2>
      <p>{{ copy.ui.safety }}</p>
      <template v-if="!short"><p>{{ copy.ui.suitability }}</p><p><strong>{{ copy.ui.urgent }}</strong></p></template>
    </div>
  </aside>
</template>
