<script setup lang="ts">
const root = ref<HTMLElement | null>(null)
const { locale } = useSite()
usePageMotion(root, locale.value)
</script>

<template>
  <main id="main" ref="root" tabindex="-1"><slot /></main>
</template>
