<script setup lang="ts">
defineProps<{ title: string; text: string; image: string; crumbs: { label: string; to?: string }[]; caption?: string }>()
const { copy } = useSite()
</script>

<template>
  <section class="relative pt-4 pb-24 lg:pt-8 lg:pb-32">
    <div data-motion="outro" class="wrap grid items-center gap-8 lg:grid-cols-[0.85fr_1fr] lg:gap-14">
      <div>
        <Breadcrumbs :items="crumbs" />
        <h1 data-motion="lines" class="mt-3 hyphens-auto break-words">{{ title }}</h1>
        <p data-motion="reveal" class="mt-5 max-w-[36ch] text-[1.2rem]">{{ text }}</p>
        <div data-motion="reveal" class="mt-7"><CallButton /></div>
      </div>
      <figure>
        <div data-motion="clip" class="frame aspect-[4/3] lg:aspect-[5/5]"><Pic :name="image" eager data-motion="parallax" /></div>
        <figcaption class="mt-3 text-base">{{ caption ?? copy.ui.stock }}</figcaption>
      </figure>
    </div>
  </section>
</template>
