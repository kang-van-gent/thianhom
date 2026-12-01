<script setup lang="ts">
const { copy, concerns, pathFor } = useSite()
usePageSeo({ title: copy.value.seo.concerns[0]!, description: copy.value.seo.concerns[1]! })
const contextIcons = ['armchair', 'footprints', 'activity', 'wind']
const chooseIcons = ['hand', 'person', 'care']
</script>

<template>
  <PageShell>
    <PageHero :title="copy.concernsHub.title" :text="copy.concernsHub.intro" image="couple-park" :crumbs="[{ label: copy.nav.concerns }]" />

    <section data-motion="sheet" class="section sheet bg-mist pb-24 md:pb-32">
      <div data-motion="outro" class="wrap">
        <h2 class="sr-only">{{ copy.nav.concerns }}</h2>
        <ul data-motion="group" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          <li v-for="concern in concerns" :key="concern.id"><ConcernCard :concern="concern" /></li>
        </ul>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet bg-navy pb-24 md:pb-32">
      <div data-motion="outro" class="wrap">
        <h2 data-motion="lines">{{ copy.concernsHub.contextTitle }}</h2>
        <ul data-motion="group" class="mt-8 grid gap-x-8 sm:grid-cols-2">
          <li v-for="(item, i) in copy.concernsHub.contexts" :key="item" data-icon-host class="flex min-h-20 items-center gap-5 border-b border-line text-[1.2rem] font-semibold text-heading"><AnimatedIcon :name="contextIcons[i]!" :size="32" />{{ item }}</li>
        </ul>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet overflow-clip bg-sand pb-24 md:pb-32">
      <div class="wrap">
        <h2 data-motion="lines">{{ copy.concernsHub.chooseTitle }}</h2>
        <ul data-motion="group" class="mt-8 grid gap-8 md:grid-cols-3">
          <li v-for="(item, i) in copy.concernsHub.choose" :key="item.title" data-icon-host>
            <span class="flex size-16 items-center justify-center rounded-full bg-navy text-heading"><AnimatedIcon :name="chooseIcons[i]!" :size="30" /></span>
            <h3 class="mt-5">{{ item.title }}</h3><p class="mt-2">{{ item.text }}</p>
          </li>
        </ul>
        <div data-motion="reveal" class="mt-6"><ArrowLink :to="pathFor('massages')">{{ copy.ui.massages }}</ArrowLink></div>
        <SafetyNote class="mt-12" />
      </div>
    </section>
    <FinalCta :title="copy.concernsHub.ctaTitle" :text="copy.concernsHub.ctaText" />
  </PageShell>
</template>
