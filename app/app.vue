<script setup lang="ts">
import type PageCurtain from '~/components/PageCurtain.vue'

const { copy, locale, business, visibleServices, servicePath } = useSite()
const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
const curtainRef = ref<InstanceType<typeof PageCurtain> | null>(null)

const transition = {
  mode: 'out-in' as const,
  css: false,
  onLeave: (_el: Element, done: () => void) => curtainRef.value ? curtainRef.value.cover(done) : done(),
  onEnter: (el: Element, done: () => void) => {
    jumpTo(pendingScroll.top)
    ScrollTrigger.refresh()
    ;(el as HTMLElement).focus({ preventScroll: true })
    if (curtainRef.value) curtainRef.value.reveal(done)
    else done()
  },
}

/**
 * What Google knows about the salon (Maps, local results). Only confirmed facts.
 * Absolute links (logo, photo, page) need the final domain in NUXT_PUBLIC_SITE_URL.
 */
const businessData = computed(() => {
  const priced = visibleServices.filter(s => s.prices.length)
  const amounts = priced.flatMap(s => s.prices.map(p => p.amountEUR))
  return {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    ...(siteUrl ? { '@id': `${siteUrl}/#business`, 'url': `${siteUrl}/${locale.value}/`, 'logo': `${siteUrl}/brand/icon-512.png`, 'image': `${siteUrl}/images/salon/og.jpg` } : {}),
    'name': business.name,
    'alternateName': 'Thianhom Thai yoga massage wellness',
    'description': copy.value.seo.home[1],
    'telephone': business.phoneUri.replace('tel:', ''),
    'address': { '@type': 'PostalAddress', 'streetAddress': business.street, 'postalCode': business.postalCode, 'addressLocality': 'Brugge', 'addressRegion': 'West-Vlaanderen', 'addressCountry': business.country },
    'areaServed': ['Sint-Kruis', 'Brugge', 'Assebroek', 'Damme', 'Oostkamp'].map(name => ({ '@type': 'Place', name })),
    'hasMap': business.directionsUrl,
    'currenciesAccepted': 'EUR',
    ...(amounts.length ? { priceRange: `€${Math.min(...amounts)}–€${Math.max(...amounts)}` } : {}),
    ...(business.openingHours ? { openingHoursSpecification: business.openingHours.map(h => ({ '@type': 'OpeningHoursSpecification', 'dayOfWeek': h.days, 'opens': h.opens, 'closes': h.closes })) } : {}),
    ...(priced.length ? {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        'name': copy.value.nav.massages,
        'itemListElement': priced.flatMap(s => s.prices.map(p => ({
          '@type': 'Offer',
          'price': p.amountEUR,
          'priceCurrency': 'EUR',
          'itemOffered': {
            '@type': 'Service',
            'name': `${copy.value.services[s.id].name} – ${p.durationMinutes} ${copy.value.ui.minutes}${p.people ? ` (${copy.value.ui.duo})` : ''}`,
            ...(siteUrl ? { url: siteUrl + servicePath(s) } : {}),
          },
        }))),
      },
    } : {}),
  }
})

useHead({
  htmlAttrs: { lang: () => LANGUAGE_TAG[locale.value] },
  script: [{ type: 'application/ld+json', innerHTML: () => JSON.stringify(businessData.value) }],
})
</script>

<template>
  <div>
    <a href="#main" class="btn-call fixed top-3 left-3 z-[60] -translate-y-32 focus:translate-y-0">{{ copy.ui.skip }}</a>
    <NuxtRouteAnnouncer />
    <SiteHeader />
    <NuxtPage :transition="transition" />
    <SiteFooter />
    <MobileCallBar />
    <PageCurtain ref="curtainRef" />
    <CookieBanner />
  </div>
</template>
