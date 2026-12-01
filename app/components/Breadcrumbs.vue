<script setup lang="ts">
const props = defineProps<{ items: { label: string; to?: string }[] }>()
const { copy, pathFor } = useSite()
const trail = computed(() => [{ label: copy.value.ui.home, to: pathFor('index') }, ...props.items])

const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
if (siteUrl) {
  useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    'itemListElement': trail.value.map((item, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': item.label, ...(item.to ? { item: siteUrl + item.to } : {}) })),
  }) }] })
}
</script>

<template>
  <nav :aria-label="copy.ui.breadcrumb">
    <ol class="flex flex-wrap items-center gap-x-2 text-base">
      <li v-for="(item, i) in trail" :key="item.label" class="flex items-center gap-2">
        <span v-if="i" aria-hidden="true">/</span>
        <NuxtLink v-if="item.to" :to="item.to" class="inline-flex min-h-11 items-center underline decoration-accent underline-offset-4 hover:decoration-heading">{{ item.label }}</NuxtLink>
        <span v-else aria-current="page">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
