<script setup lang="ts">
import type PageCurtain from '~/components/PageCurtain.vue'

const { copy, locale, business } = useSite()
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

useHead({
  htmlAttrs: { lang: () => LANGUAGE_TAG[locale.value] },
  script: [{
    type: 'application/ld+json',
    // Only confirmed facts. Hours are added once the owner provides them.
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      'name': business.name,
      'telephone': business.phoneDisplay,
      'address': { '@type': 'PostalAddress', 'streetAddress': business.street, 'postalCode': business.postalCode, 'addressLocality': 'Brugge', 'addressCountry': business.country },
      ...(siteUrl ? { url: `${siteUrl}/nl/` } : {}),
      ...(business.openingHours ? { openingHoursSpecification: business.openingHours.map(h => ({ '@type': 'OpeningHoursSpecification', 'dayOfWeek': h.days, 'opens': h.opens, 'closes': h.closes })) } : {}),
    }),
  }],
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
  </div>
</template>
