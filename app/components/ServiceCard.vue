<script setup lang="ts">
import type { Service } from '~/data/services'

defineProps<{ service: Service }>()
const { copy, servicePath } = useSite()
</script>

<template>
  <NuxtLink :to="servicePath(service)" class="group flex h-full flex-col">
    <div class="frame aspect-[4/3]">
      <Pic :name="service.images[0]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" class="transition-transform duration-700 ease-calm group-hover:scale-105" />
    </div>
    <div class="flex flex-1 flex-col pt-5">
      <h3 class="flex items-start gap-3"><AnimatedIcon :name="service.icon" class="mt-0.5" />{{ copy.services[service.id].name }}</h3>
      <p class="mt-2">{{ copy.services[service.id].sub }}</p>
      <ServicePrices :service="service" class="mt-3" compact />
      <span class="text-link mt-auto pt-2">{{ copy.ui.discover }}<AnimatedIcon name="arrow" :size="22" /></span>
    </div>
  </NuxtLink>
</template>
