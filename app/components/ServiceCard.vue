<script setup lang="ts">
import type { Service } from '~/data/services'

defineProps<{ service: Service }>()
const { copy, servicePath } = useSite()
</script>

<template>
  <NuxtLink :to="servicePath(service)" class="tap group flex h-full flex-col">
    <!-- Photo on top at every width: a side photo squeezed the prices on phones -->
    <div class="frame aspect-[16/10] w-full shrink-0 sm:aspect-[4/3]">
      <Pic :name="service.images[0]" decorative sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
    </div>
    <div class="flex min-w-0 flex-1 flex-col pt-4 sm:pt-5">
      <h3>{{ copy.services[service.id].name }}</h3>
      <p class="mt-1.5 text-muted">{{ copy.services[service.id].sub }}</p>
      <ServicePrices :service="service" class="mt-3" compact />
      <span class="text-link mt-auto pt-2">{{ copy.ui.discover }}<AnimatedIcon name="arrow" :size="20" /></span>
    </div>
  </NuxtLink>
</template>
