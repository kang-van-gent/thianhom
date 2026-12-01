<script setup lang="ts">
import type { Service } from '~/data/services'

defineProps<{ services: Service[] }>()
const { copy, servicePath } = useSite()
const colors = ['bg-mist', 'bg-sand', 'bg-candle-soft', 'bg-navy-soft']
</script>

<template>
  <div data-motion="stack" class="space-y-6 tall:space-y-[12vh]">
    <div v-for="(service, i) in services" :key="service.id" class="tall:sticky" :style="{ top: `calc(6rem + ${i * 0.9}rem)` }">
      <article :class="colors[i % 4]" class="grid overflow-hidden rounded-[1.6rem] lg:grid-cols-2">
        <div class="aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[min(66vh,36rem)]"><Pic :name="service.images[0]" class="h-full w-full object-cover" /></div>
        <div data-icon-host class="flex flex-col items-start justify-center p-6 md:p-10 lg:p-14">
          <span class="flex size-16 items-center justify-center rounded-full bg-navy text-heading"><AnimatedIcon :name="service.icon" :size="32" /></span>
          <h3 class="mt-6 !text-[clamp(1.5rem,1.2rem+1.1vw,2.1rem)]">{{ copy.services[service.id].name }}</h3>
          <p class="mt-3 max-w-[34ch] text-[1.15rem]">{{ copy.services[service.id].sub }}</p>
          <ArrowLink :to="servicePath(service)" class="mt-5">{{ copy.ui.discover }}<span class="sr-only">: {{ copy.services[service.id].name }}</span></ArrowLink>
        </div>
      </article>
    </div>
  </div>
</template>
