<script setup lang="ts">
const { copy, business, locale } = useSite()
usePageSeo({ title: copy.value.seo.contact[0]!, description: copy.value.seo.contact[1]! })
const { isStock } = useImages()
const showMap = ref(false)
</script>

<template>
  <PageShell>
    <PageHero :title="copy.contact.title" :text="copy.contact.intro" image="storefront" :caption="isStock('storefront') ? copy.home.locationCaption : ''" :crumbs="[{ label: copy.nav.contact }]" />

    <section class="section bg-navy">
      <div data-motion="outro" class="wrap">
        <h2 data-motion="lines">{{ copy.contact.detailsTitle }}</h2>
        <div data-motion="group" class="mt-8 grid gap-5 md:grid-cols-3 max-md:gap-3">
          <div data-icon-host class="border-t border-line pt-6 max-md:grid max-md:grid-cols-[auto_1fr] max-md:items-start max-md:gap-x-5">
            <AnimatedIcon name="phone" :size="34" class="text-heading max-md:row-span-2" /><h3 class="md:mt-4">{{ copy.ui.phone }}</h3>
            <a :href="business.phoneUri" class="text-link justify-self-start whitespace-nowrap select-text">{{ business.phoneDisplay }}</a>
          </div>
          <div data-icon-host class="border-t border-line pt-6 max-md:grid max-md:grid-cols-[auto_1fr] max-md:items-start max-md:gap-x-5">
            <AnimatedIcon name="pin" :size="34" class="text-heading max-md:row-span-2" /><h3 class="md:mt-4">{{ copy.ui.address }}</h3>
            <address class="mt-2 not-italic select-text">{{ business.street }}<br>{{ business.postalCode }} {{ business.city[locale] }}</address>
          </div>
          <div data-icon-host class="border-t border-line pt-6 max-md:grid max-md:grid-cols-[auto_1fr] max-md:items-start max-md:gap-x-5">
            <AnimatedIcon name="clock" :size="34" class="text-heading max-md:row-span-2" /><h3 class="md:mt-4">{{ copy.ui.hours }}</h3>
            <OpeningHours class="mt-2" />
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2 data-motion="lines">{{ copy.contact.mapTitle }}</h2>
        <!-- Google is contacted only after the visitor asks for the map. -->
        <div class="mt-8 flex min-h-72 items-center md:min-h-96 justify-center overflow-hidden rounded-image bg-navy">
          <iframe v-if="showMap" :src="business.mapEmbedUrl" :title="copy.contact.mapFrame" class="h-[30rem] w-full border-0" loading="lazy" referrerpolicy="no-referrer" />
          <div v-else class="max-w-[46ch] p-7 text-center">
            <AnimatedIcon name="map" :size="44" class="text-heading" />
            <p class="mt-4">{{ copy.contact.mapText }}</p>
            <button type="button" class="btn-outline mt-6" @click="showMap = true"><AnimatedIcon name="pin" />{{ copy.contact.mapButton }}</button>
          </div>
        </div>
        <div class="mt-4"><ArrowLink :to="business.directionsUrl" external>{{ copy.ui.route }}</ArrowLink></div>
      </div>
    </section>

    <section class="section">
      <div class="wrap space-y-14">
        <div><h2 data-motion="lines">{{ copy.contact.visitTitle }}</h2><p data-motion="reveal" class="lead mt-5 max-w-[48ch]">{{ copy.contact.visitText }}</p></div>
        <FaqList :items="copy.contact.faq" />
      </div>
    </section>
    <FinalCta />
  </PageShell>
</template>
