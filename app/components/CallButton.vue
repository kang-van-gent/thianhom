<script setup lang="ts">
const { copy, business } = useSite()
</script>

<template>
  <a :href="business.phoneUri" class="btn-call max-sm:w-full">
    <AnimatedIcon name="phone" />
    <span class="text-left">{{ copy.ui.call }}<span class="block whitespace-nowrap font-medium">{{ business.phoneDisplay }}</span></span>
  </a>
</template>
