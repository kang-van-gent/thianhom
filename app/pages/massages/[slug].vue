<script setup lang="ts">
const route = useRoute()
const { copy, locale, visibleServices, concernsById, pathFor } = useSite()

const service = visibleServices.find(s => s.slug[locale.value] === route.params.slug)!
if (!service) throw createError({ statusCode: 404, fatal: true })

const text = computed(() => copy.value.services[service.id])
usePageSeo({ title: `${text.value.name} ${copy.value.seo.serviceSuffix}`, description: `${text.value.sub} ${text.value.focusText}` })
</script>

<template>
  <PageShell>
    <PageHero :title="text.h1" :text="text.sub" :image="service.images[0]" :crumbs="[{ label: copy.nav.massages, to: pathFor('massages') }, { label: text.name }]" />

    <section data-motion="sheet" class="section sheet overflow-clip bg-mist pb-24 md:pb-32">
      <div data-motion="outro" class="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 data-motion="lines">{{ copy.service.what }}</h2>
          <p data-motion="reveal" class="mt-5 max-w-[58ch]">{{ text.what }}</p>
        </div>
        <div>
          <h2 data-motion="lines">{{ copy.service.who }}</h2>
          <ul data-motion="group" class="mt-6 space-y-3">
            <li v-for="item in text.who" :key="item" data-icon-host class="flex items-center gap-4 rounded-card bg-navy-soft p-5 font-semibold text-heading"><AnimatedIcon name="check" />{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet bg-navy pb-24 md:pb-32">
      <div data-motion="outro" class="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <figure>
          <div data-motion="clip" class="frame aspect-[4/3]"><Pic :name="service.images[1]" data-motion="parallax" /></div>
          <figcaption class="mt-3 text-base">{{ copy.ui.stock }}</figcaption>
        </figure>
        <div class="space-y-10">
          <div><h2 data-motion="lines">{{ copy.service.focus }}</h2><p data-motion="reveal" class="mt-4">{{ text.focusText }}</p></div>
          <div><h2 data-motion="lines">{{ copy.service.expect }}</h2><p data-motion="reveal" class="mt-4">{{ text.expect }}</p><p data-motion="reveal" class="mt-3">{{ copy.service.expectShared }}</p></div>
        </div>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet bg-sand pb-24 md:pb-32">
      <div data-motion="outro" class="wrap grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h2 data-motion="lines">{{ copy.service.priceTitle }}</h2>
          <ServicePrices v-if="service.prices.length" :service="service" class="mt-5" />
          <p v-else data-motion="reveal" class="mt-4 text-[1.2rem]">{{ copy.service.priceCall }}</p>
          <div data-motion="reveal" class="mt-4"><ArrowLink :to="pathFor('prices')">{{ copy.ui.prices }}</ArrowLink></div>
        </div>
        <div data-motion="reveal" class="lg:justify-self-end"><CallButton /></div>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet bg-navy pb-24 md:pb-32">
      <div class="wrap space-y-16">
        <SafetyNote />
        <FaqList :items="text.faq" />
        <div>
          <h2 data-motion="lines">{{ copy.ui.related }}</h2>
          <ul data-motion="group" class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            <li v-for="concern in concernsById(service.concernIds).slice(0, 3)" :key="concern.id"><ConcernCard :concern="concern" /></li>
          </ul>
        </div>
      </div>
    </section>
    <FinalCta />
  </PageShell>
</template>
