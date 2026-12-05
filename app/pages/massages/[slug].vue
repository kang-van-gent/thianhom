<script setup lang="ts">
const route = useRoute()
const { copy, locale, visibleServices, concernsById, pathFor } = useSite()

const service = visibleServices.find(s => s.slug[locale.value] === route.params.slug)!
if (!service) throw createError({ statusCode: 404, fatal: true })

const text = computed(() => copy.value.services[service.id])
usePageSeo({ title: `${text.value.name} ${copy.value.seo.serviceSuffix}`, description: `${text.value.sub} ${text.value.focusText}` })

const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: () => JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      'name': text.value.name,
      'description': text.value.sub,
      'serviceType': 'Massage',
      'areaServed': 'Brugge',
      'provider': siteUrl ? { '@id': `${siteUrl}/#business` } : { '@type': 'HealthAndBeautyBusiness', 'name': 'Thianhom Massage' },
      ...(service.prices.length ? {
        offers: service.prices.map(p => ({
          '@type': 'Offer',
          'name': `${p.durationMinutes} ${copy.value.ui.minutes}${p.people ? ` (${copy.value.ui.duo})` : ''}`,
          'price': p.amountEUR,
          'priceCurrency': 'EUR',
        })),
      } : {}),
    }),
  }],
})
</script>

<template>
  <PageShell>
    <PageHero :title="text.h1" :text="text.sub" :image="service.hero" :crumbs="[{ label: copy.nav.massages, to: pathFor('massages') }, { label: text.name }]" />

    <section class="section bg-navy">
      <div data-motion="outro" class="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 data-motion="lines">{{ copy.service.what }}</h2>
          <p data-motion="reveal" class="mt-5 max-w-[58ch]">{{ text.what }}</p>
        </div>
        <div>
          <h2 data-motion="lines">{{ copy.service.who }}</h2>
          <ul data-motion="group" class="mt-6 space-y-3">
            <li v-for="item in text.who" :key="item" data-icon-host class="flex items-center gap-4 border-t border-line pt-4 pb-1 text-heading"><AnimatedIcon name="check" />{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section">
      <div data-motion="outro" class="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <figure>
          <div data-motion="photo" class="frame aspect-[4/3]"><Pic :name="service.images[1]" /></div>
          <figcaption class="caption">{{ copy.ui.stock }}</figcaption>
        </figure>
        <div class="space-y-10">
          <div><h2 data-motion="lines">{{ copy.service.focus }}</h2><p data-motion="reveal" class="mt-4">{{ text.focusText }}</p></div>
          <div><h2 data-motion="lines">{{ copy.service.expect }}</h2><p data-motion="reveal" class="mt-4">{{ text.expect }}</p><p data-motion="reveal" class="mt-3">{{ copy.service.expectShared }}</p></div>
        </div>
      </div>
    </section>

    <section class="on-photo section bg-navy-soft lg:!py-32">
      <SectionBackground image="lotus-pond" />
      <div data-motion="outro" class="wrap grid items-center gap-8 max-lg:pb-8 lg:grid-cols-2">
        <div class="max-w-[30rem]">
          <h2 data-motion="lines">{{ copy.service.priceTitle }}</h2>
          <ServicePrices v-if="service.prices.length" :service="service" class="mt-5" />
          <p v-else data-motion="reveal" class="mt-4 text-[1.2rem]">{{ copy.service.priceCall }}</p>
          <div data-motion="reveal" class="mt-4"><ArrowLink :to="pathFor('prices')">{{ copy.ui.prices }}</ArrowLink></div>
        </div>
        <div data-motion="reveal" class="hidden md:block lg:justify-self-end"><CallButton /></div>
      </div>
    </section>

    <section class="section">
      <div class="wrap space-y-16">
        <SafetyNote />
        <FaqList :items="text.faq" />
        <div>
          <h2 data-motion="lines">{{ copy.ui.related }}</h2>
          <ul data-motion="group" class="mt-8 grid gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            <li v-for="concern in concernsById(service.concernIds).slice(0, 3)" :key="concern.id"><ConcernCard :concern="concern" /></li>
          </ul>
        </div>
      </div>
    </section>
    <FinalCta />
  </PageShell>
</template>
