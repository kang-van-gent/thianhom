<script setup lang="ts">
import type { Concern } from '~/data/services'

defineProps<{ concern: Concern }>()
const { copy, concernPath } = useSite()
</script>

<template>
  <NuxtLink :to="concernPath(concern)" class="group flex h-full flex-col overflow-hidden rounded-card bg-navy-soft">
    <div class="relative aspect-[4/3] overflow-hidden">
      <Pic :name="concern.image" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" class="h-full w-full object-cover transition-transform duration-700 ease-calm group-hover:scale-105" />
    </div>
    <div class="flex flex-1 items-center gap-4 p-5 md:p-6">
      <span class="flex size-13 shrink-0 items-center justify-center rounded-full bg-mist text-heading transition-colors duration-300 group-hover:bg-candle"><AnimatedIcon :name="concern.icon" /></span>
      <h3 class="flex-1">{{ copy.concerns[concern.id].name }}</h3>
      <AnimatedIcon name="arrow" class="text-heading" />
    </div>
  </NuxtLink>
</template>
