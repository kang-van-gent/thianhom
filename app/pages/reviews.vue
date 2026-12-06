<script setup lang="ts">
const { copy } = useSite()
usePageSeo({ title: copy.value.seo.reviews[0]!, description: copy.value.seo.reviews[1]! })
</script>

<template>
  <PageShell>
    <PageHero :title="copy.reviews.title" :text="copy.reviews.intro" image="frangipani" :crumbs="[{ label: copy.nav.reviews }]" compact />
    <GoogleReviews />
    <FinalCta />
  </PageShell>
</template>
