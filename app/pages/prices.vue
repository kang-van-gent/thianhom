<script setup lang="ts">
const { copy, visibleServices, servicePath, pathFor } = useSite()
// Not indexed until at least one confirmed price is published.
usePageSeo({ title: copy.value.seo.prices[0]!, description: copy.value.seo.prices[1]!, noindex: !visibleServices.some(s => s.prices.length) })
</script>

<template>
  <PageShell>
    <PageHero :title="copy.prices.title" :text="copy.prices.intro" image="waiting-area" :crumbs="[{ label: copy.nav.prices }]" />

    <section class="section bg-navy">
      <div class="wrap">
        <h2 data-motion="lines">{{ copy.prices.listTitle }}</h2>
        <ul v-if="visibleServices.length" data-motion="group" class="mt-8 border-t border-line">
          <li v-for="service in visibleServices" :key="service.id" data-icon-host class="grid items-center gap-3 border-b border-line py-5 md:grid-cols-[1fr_16rem]">
            <h3 class="flex items-center gap-4"><AnimatedIcon :name="service.icon" :size="30" /><NuxtLink :to="servicePath(service)" class="text-link">{{ copy.services[service.id].name }}</NuxtLink></h3>
            <ServicePrices v-if="service.prices.length" :service="service" compact />
            <p v-else class="md:text-right">{{ copy.prices.onRequest }}</p>
          </li>
        </ul>
        <p v-else class="mt-5">{{ copy.massages.empty }}</p>
      </div>
    </section>

    <section class="on-photo section bg-navy-soft lg:!py-32">
      <SectionBackground image="silk-diamond" />
      <div data-motion="outro" class="wrap flex flex-col gap-6 max-lg:pb-8 md:flex-row md:items-center" data-icon-host>
        <AnimatedIcon name="clock" :size="38" class="text-heading" />
        <div class="max-w-[29rem]"><h2 data-motion="lines">{{ copy.prices.durationTitle }}</h2><p data-motion="reveal" class="mt-4 max-w-[56ch]">{{ copy.prices.durationText }}</p></div>
      </div>
    </section>

    <section class="section">
      <div class="wrap"><FaqList :items="copy.prices.faq" /><div class="mt-8"><ArrowLink :to="pathFor('contact')">{{ copy.ui.contact }}</ArrowLink></div></div>
    </section>
    <FinalCta />
  </PageShell>
</template>
