<script setup lang="ts">
import type { Service } from '~/data/services'

defineProps<{ services: Service[] }>()
const { copy, servicePath } = useSite()
// Wide and narrow pictures take turns, so this looks different from the even grid of body concerns.
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']
</script>

<template>
  <div>
    <p class="mb-4 flex items-center gap-3 font-semibold text-heading md:hidden">{{ copy.ui.scrollHint }}<AnimatedIcon name="arrow" :size="22" /></p>
    <!-- Phones: swipe, with the next picture peeking in -->
    <ul class="track relative -mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-14 md:overflow-visible md:p-0 lg:grid-cols-12">
      <li v-for="(service, i) in services" :key="service.id" class="w-[80%] max-w-88 shrink-0 snap-start md:w-auto md:max-w-none" :class="spans[i % 4]">
        <NuxtLink :to="servicePath(service)" class="tap group flex h-full flex-col">
          <div data-motion="photo" class="frame aspect-[4/5] md:aspect-auto md:h-96 lg:h-[30rem]"><Pic :name="service.images[0]" decorative sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 80vw" /></div>
          <div class="flex flex-1 flex-col pt-5 md:flex-row md:items-start md:justify-between md:gap-6">
            <div><h3>{{ copy.services[service.id].name }}</h3><p class="mt-1.5 max-w-[36ch] text-muted">{{ copy.services[service.id].sub }}</p></div>
            <AnimatedIcon name="arrow" class="mt-3 text-heading md:mt-1" />
          </div>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
