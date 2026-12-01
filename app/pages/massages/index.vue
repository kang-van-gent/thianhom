<script setup lang="ts">
import type { ServiceId } from '~/data/services'

const { copy, visibleServices, servicePath, pathFor } = useSite()
usePageSeo({ title: copy.value.seo.massages[0]!, description: copy.value.seo.massages[1]! })

type Need = 'all' | 'relax' | 'neck' | 'legs'
const needs: Record<Need, { icon: string; ids?: ServiceId[] }> = {
  all: { icon: 'flower' },
  relax: { icon: 'wind', ids: ['relaxation', 'oil'] },
  neck: { icon: 'person', ids: ['back', 'deep', 'thai'] },
  legs: { icon: 'footprints', ids: ['foot', 'oil', 'relaxation'] },
}
const need = ref<Need>('all')
const grid = ref<HTMLElement | null>(null)
const shown = computed(() => {
  const ids = needs[need.value].ids
  return ids ? visibleServices.filter(s => ids.includes(s.id)) : visibleServices
})

async function choose(value: Need) {
  need.value = value
  await nextTick()
  // The page height changed, so scroll positions further down need updating.
  ScrollTrigger.refresh()
  if (canAnimate() && grid.value) gsap.fromTo(grid.value.children, { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.5, overwrite: true })
}
</script>

<template>
  <PageShell>
    <PageHero :title="copy.massages.title" :text="copy.massages.intro" image="frangipani" :crumbs="[{ label: copy.nav.massages }]" />

    <section data-motion="sheet" class="section sheet bg-mist pb-24 md:pb-32">
      <div class="wrap">
        <template v-if="visibleServices.length">
          <h2 data-motion="lines">{{ copy.massages.needsTitle }}</h2>
          <div data-motion="reveal" class="mt-7 flex flex-wrap gap-3">
            <button
              v-for="(item, key) in needs" :key="key" type="button" :aria-pressed="need === key" class="btn !px-5"
              :class="need === key ? 'bg-candle text-heading' : 'bg-navy text-heading hover:bg-navy-soft'" @click="choose(key)"
            ><AnimatedIcon :name="item.icon" :size="22" />{{ copy.massages.needs[key] }}</button>
          </div>
          <ul ref="grid" class="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            <li v-for="service in shown" :key="service.id"><ServiceCard :service="service" /></li>
          </ul>
        </template>
        <p v-else class="text-[1.2rem]">{{ copy.massages.empty }}</p>
      </div>
    </section>

    <section v-if="visibleServices.length" data-motion="sheet" class="section sheet bg-navy pb-24 md:pb-32">
      <div class="wrap">
        <h2 data-motion="lines">{{ copy.massages.compareTitle }}</h2>
        <p data-motion="reveal" class="mt-4 max-w-[56ch]">{{ copy.massages.compareText }}</p>
        <table class="mt-8 block w-full text-left md:table">
          <thead class="sr-only md:not-sr-only md:table-header-group">
            <tr class="border-b-2 border-heading text-heading"><th v-for="(label, key) in copy.massages.compare" :key="key" scope="col" class="py-4 pr-5 font-semibold">{{ label }}</th></tr>
          </thead>
          <tbody class="block md:table-row-group">
            <tr v-for="service in visibleServices" :key="service.id" class="block border-b border-line py-5 md:table-row">
              <th scope="row" class="block py-1 pr-5 font-display text-[1.1rem] md:table-cell md:py-5 md:align-top"><NuxtLink :to="servicePath(service)" class="text-link">{{ copy.services[service.id].name }}</NuxtLink></th>
              <td v-for="key in (['pressure', 'style', 'focus'] as const)" :key="key" class="block py-1 pr-5 md:table-cell md:py-5 md:align-top">
                <strong class="text-heading md:hidden">{{ copy.massages.compare[key] }}: </strong>{{ copy.services[service.id][key] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet bg-sand pb-24 md:pb-32">
      <div data-motion="outro" class="wrap grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 data-motion="lines">{{ copy.massages.guideTitle }}</h2>
          <p data-motion="reveal" class="mt-5 max-w-[44ch] text-[1.15rem]">{{ copy.massages.guideText }}</p>
          <div data-motion="reveal" class="mt-5 flex flex-wrap gap-x-8"><ArrowLink :to="pathFor('concerns')">{{ copy.ui.concerns }}</ArrowLink><ArrowLink :to="pathFor('prices')">{{ copy.ui.prices }}</ArrowLink></div>
        </div>
        <SafetyNote short />
      </div>
    </section>
    <FinalCta />
  </PageShell>
</template>
