<script setup lang="ts">
defineProps<{ to: string; external?: boolean }>()
const { copy } = useSite()
</script>

<template>
  <a v-if="external" :href="to" target="_blank" rel="noopener" class="text-link">
    <slot /><span class="sr-only">{{ copy.ui.newTab }}</span><AnimatedIcon name="external" :size="22" />
  </a>
  <NuxtLink v-else :to="to" class="text-link"><slot /><AnimatedIcon name="arrow" :size="22" /></NuxtLink>
</template>
