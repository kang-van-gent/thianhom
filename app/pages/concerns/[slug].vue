<script setup lang="ts">
const route = useRoute()
const { copy, locale, concerns, servicesById, pathFor } = useSite()

const concern = concerns.find(c => c.slug[locale.value] === route.params.slug)!
if (!concern) throw createError({ statusCode: 404, fatal: true })

const text = computed(() => copy.value.concerns[concern.id])
const related = servicesById(concern.serviceIds)
usePageSeo({ title: `${text.value.name} ${copy.value.seo.concernSuffix}`, description: `${text.value.h1} ${text.value.sub}` })
</script>

<template>
  <PageShell>
    <PageHero :title="text.h1" :text="text.sub" :image="concern.image" :crumbs="[{ label: copy.nav.concerns, to: pathFor('concerns') }, { label: text.name }]" />

    <section data-motion="sheet" class="section sheet overflow-clip bg-mist pb-24 md:pb-32">
      <SenThread class="absolute top-0 left-1/2 hidden h-full -translate-x-1/2 text-sage/50 lg:block" />
      <div data-motion="outro" class="wrap relative grid gap-12 lg:grid-cols-2 lg:gap-40">
        <div><h2 data-motion="lines">{{ copy.concern.context }}</h2><p data-motion="reveal" class="mt-5 text-[1.15rem]">{{ text.context }}</p></div>
        <div class="lg:mt-32"><h2 data-motion="lines">{{ copy.concern.feel }}</h2><p data-motion="reveal" class="mt-5 text-[1.15rem]">{{ text.feel }}</p></div>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet bg-navy pb-24 md:pb-32">
      <div class="wrap">
        <h2 data-motion="lines">{{ copy.concern.help }}</h2>
        <p data-motion="reveal" class="mt-5 max-w-[56ch] text-[1.2rem]">{{ text.help }}</p>
        <h2 data-motion="lines" class="mt-16">{{ copy.concern.related }}</h2>
        <ul v-if="related.length" data-motion="group" class="mt-8 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="service in related" :key="service.id"><ServiceCard :service="service" /></li>
        </ul>
        <p v-else class="mt-5">{{ copy.concern.relatedEmpty }}</p>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet bg-sand pb-24 md:pb-32">
      <div data-motion="outro" class="wrap flex flex-col gap-6 md:flex-row md:items-center" data-icon-host>
        <span class="flex size-20 shrink-0 items-center justify-center rounded-full bg-navy text-heading"><AnimatedIcon name="sprout" :size="38" /></span>
        <div><h2 data-motion="lines">{{ copy.concern.self }}</h2><p data-motion="reveal" class="mt-4 max-w-[56ch]">{{ copy.concern.selfText }}</p></div>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet bg-navy pb-24 md:pb-32">
      <div class="wrap space-y-16">
        <SafetyNote />
        <FaqList :items="text.faq" />
        <div class="flex flex-wrap gap-x-8"><ArrowLink :to="pathFor('prices')">{{ copy.ui.prices }}</ArrowLink><ArrowLink :to="pathFor('contact')">{{ copy.ui.contact }}</ArrowLink></div>
      </div>
    </section>
    <FinalCta />
  </PageShell>
</template>
