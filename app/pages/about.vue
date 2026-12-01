<script setup lang="ts">
const { copy, pathFor } = useSite()
usePageSeo({ title: copy.value.seo.about[0]!, description: copy.value.seo.about[1]! })
const icons = ['care', 'flower', 'message']
</script>

<template>
  <PageShell>
    <PageHero :title="copy.about.title" :text="copy.about.story" image="lotus-pink" :crumbs="[{ label: copy.nav.about }]" />

    <section data-motion="sheet" class="section sheet overflow-clip bg-mist pb-24 md:pb-32">
      <SenThread class="absolute top-0 right-[6%] hidden h-full text-sage/60 lg:block" />
      <div data-motion="outro" class="wrap relative">
        <p data-motion="reveal" class="max-w-[30ch] font-display text-[clamp(1.4rem,1.1rem+1.4vw,2.1rem)] font-semibold leading-snug text-heading">{{ copy.about.storyText }}</p>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet bg-navy pb-24 md:pb-32">
      <div data-motion="outro" class="wrap">
        <h2 data-motion="lines">{{ copy.about.philosophy }}</h2>
        <ul data-motion="group" class="mt-9 grid gap-8 md:grid-cols-3">
          <li v-for="(value, i) in copy.about.values" :key="value.title" data-icon-host>
            <span class="flex size-16 items-center justify-center rounded-full bg-candle-soft text-heading"><AnimatedIcon :name="icons[i]!" :size="30" /></span>
            <h3 class="mt-5">{{ value.title }}</h3><p class="mt-2">{{ value.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Team and salon photos belong here once the owner supplies them, with consent. -->

    <section data-motion="sheet" class="section sheet bg-sand pb-24 md:pb-32">
      <div data-motion="outro" class="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div data-motion="clip" class="frame aspect-[4/3]"><Pic name="watpho-diagram" data-motion="parallax" /></div>
        <div>
          <h2 data-motion="lines">{{ copy.about.rootsTitle }}</h2>
          <p data-motion="reveal" class="mt-5">{{ copy.about.rootsText }}</p>
          <div data-motion="reveal" class="mt-5"><ArrowLink :to="pathFor('massages')">{{ copy.ui.massages }}</ArrowLink></div>
        </div>
      </div>
    </section>
    <FinalCta />
  </PageShell>
</template>
