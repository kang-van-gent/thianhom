<script setup lang="ts">
const { copy, business, concerns, visibleServices, servicesById, pathFor } = useSite()
usePageSeo({ title: copy.value.seo.home[0]!, description: copy.value.seo.home[1]! })

const featured = servicesById(['thai', 'oil', 'relaxation', 'foot'])
const trustIcons = ['pin', 'care', 'phone']
const stepIcons = ['flower', 'phone', 'calendar']
</script>

<template>
  <PageShell>
    <!-- 1. Hero -->
    <section class="relative px-2 pb-6 md:px-4">
      <div class="relative">
        <div class="h-[34svh] min-h-56 lg:h-[calc(100svh-7rem)] lg:max-h-[56rem] lg:min-h-[36rem]"><HeroVideo /></div>
        <div class="relative z-10 -mt-9 rounded-t-[1.6rem] bg-navy px-3 pt-7 lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[min(46%,43rem)] lg:rounded-none lg:rounded-tr-sheet lg:p-10 lg:pb-5 lg:pl-5 notch">
          <h1 data-motion="lines">{{ copy.home.heroTitle }}</h1>
          <p data-motion="reveal" class="mt-4 max-w-[40ch] md:text-[1.2rem]">{{ copy.home.heroText }}</p>
          <div data-motion="reveal" class="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <CallButton />
            <ArrowLink :to="pathFor('massages')">{{ copy.ui.massages }}</ArrowLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Trust strip -->
    <section class="pt-6 pb-20">
      <ul data-motion="group" class="wrap grid gap-3 sm:grid-cols-3">
        <li v-for="(label, i) in copy.home.trust" :key="label" data-icon-host class="flex items-center gap-3 font-semibold text-heading sm:justify-center">
          <AnimatedIcon :name="trustIcons[i]!" :size="28" />{{ label }}
        </li>
      </ul>
    </section>

    <!-- 3. Intro -->
    <section data-motion="sheet" class="section sheet overflow-clip bg-mist pb-24 md:pb-32">
      <SenThread class="absolute top-0 right-[38%] hidden h-full text-sage/60 lg:block" />
      <div data-motion="outro" class="wrap relative grid items-center gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 data-motion="lines">{{ copy.home.introTitle }}</h2>
          <p data-motion="reveal" class="mt-5 max-w-[38ch] text-[1.2rem]">{{ copy.home.introText }}</p>
          <div data-motion="reveal" class="mt-5"><ArrowLink :to="pathFor('about')">{{ copy.nav.about }}</ArrowLink></div>
        </div>
        <figure class="relative lg:col-span-6 lg:col-start-7">
          <div data-motion="clip" class="frame aspect-[4/3] w-[88%]"><Pic name="frangipani" data-motion="parallax" /></div>
          <div data-motion="clip" class="frame -mt-[22%] ml-auto aspect-square w-[44%]"><Pic name="oil-pour" data-motion="parallax" sizes="25vw" /></div>
          <figcaption class="mt-3 text-base">{{ copy.ui.stock }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- 4. Concerns -->
    <section data-motion="sheet" class="section sheet bg-navy pb-24 md:pb-32">
      <div data-motion="outro" class="wrap">
        <h2 data-motion="lines">{{ copy.home.concernsTitle }}</h2>
        <p data-motion="reveal" class="mt-4 text-[1.2rem]">{{ copy.home.concernsText }}</p>
        <ul data-motion="group" class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          <li v-for="concern in concerns" :key="concern.id"><ConcernCard :concern="concern" /></li>
        </ul>
      </div>
    </section>

    <!-- 5. Featured massages (approved services only on the live site) -->
    <section v-if="visibleServices.length" class="section sheet bg-navy pt-4 pb-24 md:pt-8 md:pb-32">
      <div class="wrap">
        <div class="mb-10 max-w-[46rem]">
          <h2 data-motion="lines">{{ copy.home.massagesTitle }}</h2>
          <p data-motion="reveal" class="mt-4 text-[1.2rem]">{{ copy.home.massagesText }}</p>
        </div>
        <MassageStack :services="featured.length ? featured : visibleServices.slice(0, 4)" />
        <div data-motion="reveal" class="mt-10"><ArrowLink :to="pathFor('massages')">{{ copy.ui.massages }}</ArrowLink></div>
      </div>
    </section>

    <!-- 6. Bruges story -->
    <section class="relative bg-navy pb-16">
      <div data-motion="expand" class="relative h-[62svh] min-h-96 overflow-hidden lg:h-[88svh]">
        <Pic name="canal-day" data-motion="parallax" sizes="100vw" class="h-full w-full object-cover" />
      </div>
      <div class="wrap relative -mt-28 lg:-mt-44">
        <div data-motion="reveal" class="max-w-[36rem] rounded-[1.6rem] bg-navy p-7 md:p-11">
          <h2>{{ copy.home.storyTitle }}</h2>
          <p class="mt-4 text-[1.2rem]">{{ copy.home.storyText }}</p>
        </div>
      </div>
    </section>

    <!-- 7. How to book -->
    <section data-motion="sheet" class="section sheet overflow-clip bg-sand pb-24 md:pb-32">
      <div data-motion="outro" class="wrap">
        <h2 data-motion="lines">{{ copy.home.stepsTitle }}</h2>
        <SenThread shape="wave" class="mt-6 hidden w-full text-navy/50 lg:block" />
        <ol data-motion="group" class="mt-8 grid gap-9 lg:mt-4 lg:grid-cols-3 lg:gap-12">
          <li v-for="(step, i) in copy.home.steps" :key="step.title" data-icon-host class="flex gap-5 lg:block">
            <span class="flex size-16 shrink-0 items-center justify-center rounded-full bg-navy text-heading"><AnimatedIcon :name="stepIcons[i]!" :size="30" /></span>
            <div class="lg:mt-5"><h3>{{ i + 1 }}. {{ step.title }}</h3><p class="mt-2 max-w-[30ch]">{{ step.text }}</p></div>
          </li>
        </ol>
        <div data-motion="reveal" class="mt-10"><CallButton /></div>
      </div>
    </section>

    <!-- 8. Thai art. Takes the place of the salon gallery until real salon photos are available. -->
    <ArtGallery />

    <!-- 9. Reviews are left out on purpose: none have been verified. -->

    <!-- 10. Location -->
    <section data-motion="sheet" class="section sheet bg-navy pb-24 md:pb-32">
      <div data-motion="outro" class="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <figure>
          <div data-motion="clip" class="frame aspect-[4/3]"><Pic name="kruispoort" data-motion="parallax" /></div>
          <figcaption class="mt-3 text-base">{{ copy.home.locationCaption }}</figcaption>
        </figure>
        <div>
          <h2 data-motion="lines">{{ copy.home.locationTitle }}</h2>
          <div data-motion="reveal" class="mt-6 flex gap-3"><AnimatedIcon name="clock" class="mt-0.5 text-heading" /><OpeningHours /></div>
          <div data-motion="reveal" class="mt-5"><ArrowLink :to="business.directionsUrl" external>{{ copy.ui.route }}</ArrowLink></div>
        </div>
      </div>
    </section>

    <!-- 11. Final call to action -->
    <FinalCta />
  </PageShell>
</template>
