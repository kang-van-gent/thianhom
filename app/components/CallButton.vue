<script setup lang="ts">
withDefaults(defineProps<{ number?: boolean }>(), { number: true })
const { copy, business } = useSite()
</script>

<template>
  <a :href="business.phoneUri" class="btn-call">
    <AnimatedIcon name="phone" />
    <span class="text-left">
      {{ copy.ui.call }}
      <span v-if="number" class="block whitespace-nowrap text-[0.95em] font-medium">{{ business.phoneLocal }}</span>
    </span>
  </a>
</template>
