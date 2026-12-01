<script setup lang="ts">
const root = ref<HTMLElement | null>(null)
const { locale } = useSite()
usePageMotion(root, locale.value)

// Opening a question changes the page height, so scroll positions below it need updating.
const onToggle = () => ScrollTrigger.refresh()
</script>

<template>
  <main id="main" ref="root" tabindex="-1" @toggle.capture="onToggle"><slot /></main>
</template>
