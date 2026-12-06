<script setup lang="ts">
const { copy, business, locale, concerns, visibleServices, servicesById, pathFor } = useSite()
const { available, isStock } = useImages()
usePageSeo({ title: copy.value.seo.home[0]!, description: copy.value.seo.home[1]! })

const featured = servicesById(['thai', 'oil', 'relaxation', 'foot'])
const stepIcons = ['flower', 'phone', 'calendar']
const gallery = ['treatment-space', 'waiting-area', 'thai-interior', 'thai-room'] as const
// The mosaic needs at least three salon photos. A stock photo must never appear as "inside Thianhom".
const galleryPhotos = gallery.filter(name => available(name) && !isStock(name))
</script>

<template>
  <PageShell>
    <!-- 1. Hero: full-screen video. Upright phones and tablets: text at the bottom over a dark fade. Wide screens and sideways phones: text over a darkened side. -->
    <section class="relative isolate flex min-h-[max(34rem,calc(100svh-76px))] items-end md:min-h-[max(38rem,calc(100svh-84px))] overlay:min-h-[min(calc(100svh-85px),62rem)] overlay:items-center">
      <HeroVideo class="!absolute inset-0" />
      <div class="wrap pointer-events-none relative z-10 pt-40 pb-10 md:pb-16 overlay:py-16 short:!py-3">
        <div data-motion="outro" class="pointer-events-auto overlay:max-w-[31rem] short:!max-w-[24rem]">
          <p data-motion="reveal" class="eyebrow short:hidden">{{ copy.home.eyebrow }}</p>
          <h1 data-motion="lines" class="mt-3 md:mt-5 short:!mt-0 short:!text-[1.5rem]">{{ copy.home.heroTitle }}</h1>
          <p data-motion="reveal" class="mt-4 max-w-[36ch] text-[1.12rem] md:mt-6 md:text-[1.2rem] short:!mt-2 short:!text-base short:leading-snug">{{ copy.home.heroText }}</p>
          <div data-motion="reveal" class="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 md:mt-8 short:!mt-3">
            <CallButton />
            <ArrowLink :to="pathFor('massages')">{{ copy.ui.massages }}</ArrowLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Trust strip -->
    <section class="wrap pt-2 md:pt-0">
      <ul data-motion="group" class="grid border-y border-line max-md:divide-y max-md:divide-line md:grid-cols-3 md:divide-x md:divide-line">
        <li class="py-4 text-heading md:py-6">{{ business.street }}, {{ business.city[locale] }}</li>
        <li class="py-4 text-heading md:py-6 md:text-center">{{ copy.home.trust[1] }}</li>
        <li class="py-4 text-heading md:py-6 md:text-right">{{ copy.home.trust[2] }}</li>
      </ul>
    </section>

    <!-- 3. Welcome -->
    <section class="on-photo section mt-12 bg-navy lg:mt-20 lg:flex lg:min-h-[min(88svh,56rem)] lg:items-center">
      <SectionBackground image="brand-lounge" text="right" layout="tall" />
      <div data-motion="outro" class="wrap photo-space lg:grid lg:grid-cols-12">
        <div class="lg:col-span-5 lg:col-start-8">
          <h2 data-motion="lines">{{ copy.home.introTitle }}</h2>
          <p data-motion="reveal" class="lead mt-5">{{ copy.home.introText }}</p>
          <div data-motion="reveal" class="mt-4"><ArrowLink :to="pathFor('about')">{{ copy.nav.about }}</ArrowLink></div>
        </div>
      </div>
    </section>

    <!-- 4. Body concerns -->
    <section class="section bg-navy">
      <div data-motion="outro" class="wrap">
        <div class="max-w-[44rem]">
          <h2 data-motion="lines">{{ copy.home.concernsTitle }}</h2>
          <p data-motion="reveal" class="lead mt-4">{{ copy.home.concernsText }}</p>
        </div>
        <ul data-motion="group" class="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 md:mt-12 lg:grid-cols-3">
          <li v-for="concern in concerns" :key="concern.id"><ConcernCard :concern="concern" /></li>
        </ul>
      </div>
    </section>

    <!-- 5. Featured massages (approved services only on the live site) -->
    <section v-if="visibleServices.length" class="section">
      <div class="wrap">
        <div class="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 md:mb-12">
          <div class="max-w-[44rem]">
            <h2 data-motion="lines">{{ copy.home.massagesTitle }}</h2>
            <p data-motion="reveal" class="lead mt-4">{{ copy.home.massagesText }}</p>
          </div>
          <ArrowLink :to="pathFor('massages')">{{ copy.ui.massages }}</ArrowLink>
        </div>
        <FeaturedMassages :services="featured.length ? featured : visibleServices.slice(0, 4)" />
      </div>
    </section>

    <!-- 6. Bruges story -->
    <section class="on-photo section bg-navy-soft lg:flex lg:min-h-[min(82svh,52rem)] lg:items-center">
      <SectionBackground image="canal-day" layout="tall" :caption="copy.home.storyCaption" />
      <div data-motion="outro" class="wrap photo-space max-lg:pb-8">
        <div class="max-w-[30rem]">
          <h2 data-motion="lines">{{ copy.home.storyTitle }}</h2>
          <p data-motion="reveal" class="lead mt-4 max-w-[38ch]">{{ copy.home.storyText }}</p>
        </div>
      </div>
    </section>

    <!-- 7. How to book -->
    <section class="section">
      <div data-motion="outro" class="wrap">
        <h2 data-motion="lines">{{ copy.home.stepsTitle }}</h2>
        <ol data-motion="group" class="mt-8 grid gap-7 md:mt-12 md:grid-cols-3 md:gap-6">
          <li v-for="(step, i) in copy.home.steps" :key="step.title" data-icon-host class="flex gap-5 border-t border-line pt-6 md:block">
            <AnimatedIcon :name="stepIcons[i]!" :size="30" class="text-heading" />
            <div class="md:mt-6"><h3>{{ i + 1 }}. {{ step.title }}</h3><p class="mt-2 max-w-[32ch] text-muted">{{ step.text }}</p></div>
          </li>
        </ol>
        <!-- Phones already show the call bar here -->
        <div data-motion="reveal" class="mt-10 hidden md:block"><CallButton /></div>
      </div>
    </section>

    <!-- 8. Inside Thianhom -->
    <section v-if="galleryPhotos.length >= 3" class="section bg-navy">
      <div class="wrap">
        <h2 data-motion="lines" class="mb-8 max-w-[20ch] md:mb-12">{{ copy.home.galleryTitle }}</h2>
        <GalleryMosaic :images="galleryPhotos" />
      </div>
    </section>

    <!-- 9. Google reviews, loaded in the browser. Hidden when Google returns none. -->
    <GoogleReviews home />

    <!-- 10. Location -->
    <section class="section">
      <div data-motion="outro" class="wrap grid items-center gap-9 lg:grid-cols-12 lg:gap-6">
        <div class="lg:col-span-5">
          <h2 data-motion="lines">{{ copy.home.locationTitle }}</h2>
          <div data-motion="reveal" class="mt-6"><OpeningHours /></div>
          <div data-motion="reveal" class="mt-3 flex flex-col items-start">
            <a :href="business.phoneUri" class="text-link whitespace-nowrap">{{ business.phoneDisplay }}</a>
            <ArrowLink :to="business.directionsUrl" external>{{ copy.ui.route }}</ArrowLink>
          </div>
        </div>
        <figure class="max-lg:order-first lg:col-span-6 lg:col-start-7">
          <div data-motion="photo" class="frame aspect-[4/3]"><Pic name="storefront" /></div>
          <figcaption v-if="isStock('storefront')" class="caption">{{ copy.home.locationCaption }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- 11. Final call to action -->
    <FinalCta />
  </PageShell>
</template>
