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
const shown = computed(() => {
  const ids = needs[need.value].ids
  return ids ? visibleServices.filter(s => ids.includes(s.id)) : visibleServices
})

async function choose(value: Need) {
  need.value = value
  await nextTick()
  // The page height changed, so scroll positions further down need updating.
  ScrollTrigger.refresh()
}
</script>

<template>
  <PageShell>
    <PageHero :title="copy.massages.title" :text="copy.massages.intro" image="treatment-space" :crumbs="[{ label: copy.nav.massages }]" />

    <section class="section bg-navy">
      <div class="wrap">
        <template v-if="visibleServices.length">
          <h2 data-motion="lines">{{ copy.massages.needsTitle }}</h2>
          <div data-motion="reveal" class="mt-6 grid gap-3 min-[360px]:grid-cols-2 sm:flex sm:flex-wrap">
            <button
              v-for="(item, key) in needs" :key="key" type="button" :aria-pressed="need === key" class="btn !px-4 max-sm:flex-col max-sm:!gap-1.5 sm:!px-5"
              :class="need === key ? 'bg-ivory text-navy' : 'border border-control text-heading'" @click="choose(key)"
            ><AnimatedIcon :name="item.icon" :size="22" />{{ copy.massages.needs[key] }}</button>
          </div>
          <ul class="mt-10 grid gap-x-7 gap-y-10 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            <li v-for="service in shown" :key="service.id"><ServiceCard :service="service" /></li>
          </ul>
        </template>
        <p v-else class="text-[1.2rem]">{{ copy.massages.empty }}</p>
      </div>
    </section>

    <section v-if="visibleServices.length" class="section">
      <div class="wrap">
        <h2 data-motion="lines">{{ copy.massages.compareTitle }}</h2>
        <p data-motion="reveal" class="mt-4 max-w-[56ch]">{{ copy.massages.compareText }}</p>
        <!-- Phones: tap a massage to compare -->
        <div class="mt-5 md:hidden">
          <details v-for="service in visibleServices" :key="service.id" class="border-b border-line">
            <summary class="flex min-h-16 cursor-pointer items-center justify-between gap-5 py-3 font-display text-[1.15rem] font-bold text-heading">
              {{ copy.services[service.id].name }}<AnimatedIcon name="chevron" class="faq-chevron transition-transform duration-300" />
            </summary>
            <dl class="space-y-2">
              <div v-for="key in (['pressure', 'style', 'focus'] as const)" :key="key">
                <dt class="inline font-semibold text-heading">{{ copy.massages.compare[key] }}: </dt><dd class="inline">{{ copy.services[service.id][key] }}</dd>
              </div>
            </dl>
            <ArrowLink :to="servicePath(service)" class="my-3">{{ copy.ui.discover }}<span class="sr-only">: {{ copy.services[service.id].name }}</span></ArrowLink>
          </details>
        </div>
        <table class="mt-8 hidden w-full text-left md:table">
          <thead>
            <tr class="border-b-2 border-heading text-heading"><th v-for="(label, key) in copy.massages.compare" :key="key" scope="col" class="py-4 pr-5 font-semibold">{{ label }}</th></tr>
          </thead>
          <tbody>
            <tr v-for="service in visibleServices" :key="service.id" class="border-b border-line">
              <th scope="row" class="py-5 pr-5 align-top font-display text-[1.1rem]"><NuxtLink :to="servicePath(service)" class="text-link">{{ copy.services[service.id].name }}</NuxtLink></th>
              <td v-for="key in (['pressure', 'style', 'focus'] as const)" :key="key" class="py-5 pr-5 align-top">{{ copy.services[service.id][key] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="section bg-navy">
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
