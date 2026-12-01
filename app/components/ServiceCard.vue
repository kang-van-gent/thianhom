<script setup lang="ts">
import type { Service } from '~/data/services'

defineProps<{ service: Service }>()
const { copy, servicePath } = useSite()
</script>

<template>
  <NuxtLink :to="servicePath(service)" class="tap group flex h-full gap-4 sm:flex-col sm:gap-0">
    <div class="frame w-24 shrink-0 self-stretch min-[360px]:w-28 sm:aspect-[4/3] sm:w-full">
      <Pic :name="service.images[0]" decorative sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 8rem" />
    </div>
    <div class="flex min-w-0 flex-1 flex-col py-1 sm:pt-5 sm:pb-0">
      <h3 class="max-sm:!text-[1.12rem]">{{ copy.services[service.id].name }}</h3>
      <p class="mt-1.5 text-muted">{{ copy.services[service.id].sub }}</p>
      <ServicePrices :service="service" class="mt-3" compact />
      <span class="text-link mt-auto pt-2 max-sm:min-h-0">{{ copy.ui.discover }}<AnimatedIcon name="arrow" :size="20" /></span>
    </div>
  </NuxtLink>
</template>
