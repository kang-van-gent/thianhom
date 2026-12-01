<script setup lang="ts">
const { copy, business, locale } = useSite()
usePageSeo({ title: copy.value.seo.contact[0]!, description: copy.value.seo.contact[1]! })
const showMap = ref(false)
</script>

<template>
  <PageShell>
    <PageHero :title="copy.contact.title" :text="copy.contact.intro" image="kruispoort" :caption="copy.home.locationCaption" :crumbs="[{ label: copy.nav.contact }]" />

    <section data-motion="sheet" class="section sheet bg-mist pb-24 md:pb-32">
      <div data-motion="outro" class="wrap">
        <h2 data-motion="lines">{{ copy.contact.detailsTitle }}</h2>
        <div data-motion="group" class="mt-8 grid gap-5 md:grid-cols-3">
          <div data-icon-host class="rounded-card bg-navy-soft p-6">
            <AnimatedIcon name="phone" :size="34" class="text-heading" /><h3 class="mt-4">{{ copy.ui.phone }}</h3>
            <a :href="business.phoneUri" class="text-link whitespace-nowrap select-text">{{ business.phoneDisplay }}</a>
          </div>
          <div data-icon-host class="rounded-card bg-navy-soft p-6">
            <AnimatedIcon name="pin" :size="34" class="text-heading" /><h3 class="mt-4">{{ copy.ui.address }}</h3>
            <address class="mt-2 not-italic select-text">{{ business.street }}<br>{{ business.postalCode }} {{ business.city[locale] }}</address>
          </div>
          <div data-icon-host class="rounded-card bg-navy-soft p-6">
            <AnimatedIcon name="clock" :size="34" class="text-heading" /><h3 class="mt-4">{{ copy.ui.hours }}</h3>
            <OpeningHours class="mt-2" />
          </div>
        </div>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet bg-navy pb-24 md:pb-32">
      <div class="wrap">
        <h2 data-motion="lines">{{ copy.contact.mapTitle }}</h2>
        <!-- Google is contacted only after the visitor asks for the map. -->
        <div class="mt-8 flex min-h-96 items-center justify-center overflow-hidden rounded-card bg-sand">
          <iframe v-if="showMap" :src="business.mapEmbedUrl" :title="copy.contact.mapFrame" class="h-[30rem] w-full border-0" loading="lazy" referrerpolicy="no-referrer" />
          <div v-else class="max-w-[46ch] p-7 text-center">
            <AnimatedIcon name="map" :size="44" class="text-heading" />
            <p class="mt-4">{{ copy.contact.mapText }}</p>
            <button type="button" class="btn mt-6 bg-navy text-heading hover:bg-navy-soft" @click="showMap = true"><AnimatedIcon name="pin" />{{ copy.contact.mapButton }}</button>
          </div>
        </div>
        <div class="mt-4"><ArrowLink :to="business.directionsUrl" external>{{ copy.ui.route }}</ArrowLink></div>
      </div>
    </section>

    <section data-motion="sheet" class="section sheet bg-navy pt-4 pb-24 md:pt-8 md:pb-32">
      <div class="wrap grid gap-14 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
        <div><h2 data-motion="lines">{{ copy.contact.visitTitle }}</h2><p data-motion="reveal" class="mt-5 text-[1.15rem]">{{ copy.contact.visitText }}</p></div>
        <FaqList :items="copy.contact.faq" />
      </div>
    </section>
    <FinalCta />
  </PageShell>
</template>
