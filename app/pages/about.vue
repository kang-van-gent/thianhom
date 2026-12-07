<script setup lang="ts">
const { copy, pathFor } = useSite()
const { available, isStock } = useImages()
usePageSeo({ title: copy.value.seo.about[0]!, description: copy.value.seo.about[1]! })

const gallery = ['treatment-space', 'waiting-area', 'thai-interior', 'thai-room', 'window-treatment'] as const
const galleryPhotos = gallery.filter(name => available(name) && !isStock(name))
</script>

<template>
  <PageShell>
    <PageHero :title="copy.about.title" :text="copy.about.story" image="thai-room" :crumbs="[{ label: copy.nav.about }]" />

    <section class="section bg-navy">
      <div data-motion="outro" class="wrap grid items-center gap-9 lg:grid-cols-12 lg:gap-6">
        <figure class="lg:col-span-5"><div data-motion="photo" class="frame aspect-[4/5]"><Pic name="brand-lounge" /></div><figcaption v-if="isStock('brand-lounge')" class="caption">{{ copy.ui.stock }}</figcaption></figure>
        <p data-motion="reveal" class="max-w-[26ch] font-display text-[clamp(1.4rem,1rem+1.5vw,2.1rem)] leading-snug font-medium text-heading lg:col-span-6 lg:col-start-7">{{ copy.about.storyText }}</p>
      </div>
    </section>

    <section class="section">
      <div data-motion="outro" class="wrap">
        <h2 data-motion="lines">{{ copy.about.philosophy }}</h2>
        <ul data-motion="group" class="mt-8 grid gap-7 md:mt-12 md:grid-cols-3 md:gap-6">
          <li v-for="value in copy.about.values" :key="value.title" class="border-t border-line pt-6"><h3>{{ value.title }}</h3><p class="mt-2 text-muted">{{ value.text }}</p></li>
        </ul>
      </div>
    </section>

    <!-- Team: photo shared by the owner's family, with her consent -->
    <section class="section bg-navy">
      <div data-motion="outro" class="wrap grid items-center gap-9 md:grid-cols-12 md:gap-6">
        <figure class="md:col-span-5 lg:col-span-4 lg:col-start-2"><div data-motion="photo" class="frame aspect-square"><Pic name="team-yuvadee" sizes="(min-width: 768px) 40vw, 100vw" /></div></figure>
        <div class="md:col-span-6 md:col-start-7">
          <h2 data-motion="lines">{{ copy.about.team.title }}</h2>
          <p data-motion="reveal" class="mt-5 font-semibold text-heading">{{ copy.about.team.name }}<span class="block font-normal text-muted">{{ copy.about.team.role }}</span></p>
          <p data-motion="reveal" class="lead mt-4 max-w-[38ch]">{{ copy.about.team.text }}</p>
        </div>
      </div>
    </section>

    <section class="on-photo section lg:flex lg:min-h-[min(82svh,52rem)] lg:items-center">
      <SectionBackground image="watpho-figures" text="right" layout="tall" :caption="copy.about.rootsCaption" />
      <div data-motion="outro" class="wrap photo-space max-lg:pb-8 lg:grid lg:grid-cols-12">
        <div class="lg:col-span-5 lg:col-start-8">
          <h2 data-motion="lines">{{ copy.about.rootsTitle }}</h2>
          <p data-motion="reveal" class="mt-5">{{ copy.about.rootsText }}</p>
          <div data-motion="reveal" class="mt-4"><ArrowLink :to="pathFor('massages')">{{ copy.ui.massages }}</ArrowLink></div>
        </div>
      </div>
    </section>

    <section v-if="galleryPhotos.length >= 3" class="section bg-navy">
      <div class="wrap">
        <h2 data-motion="lines" class="mb-8 max-w-[20ch] md:mb-12">{{ copy.home.galleryTitle }}</h2>
        <GalleryMosaic :images="galleryPhotos" />
      </div>
    </section>

    <FinalCta />
  </PageShell>
</template>
