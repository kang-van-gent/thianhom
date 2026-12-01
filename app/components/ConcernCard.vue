<script setup lang="ts">
import type { Concern } from '~/data/services'

defineProps<{ concern: Concern }>()
const { copy, concernPath } = useSite()
</script>

<!-- Phones: a compact row that is easy to read and tap. Larger screens: picture above text. -->
<template>
  <NuxtLink :to="concernPath(concern)" class="tap group flex h-full items-center gap-4 sm:flex-col sm:items-stretch sm:gap-0">
    <div class="frame aspect-square w-24 shrink-0 min-[360px]:w-28 sm:aspect-[4/3] sm:w-full">
      <Pic :name="concern.image" decorative sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 8rem" />
    </div>
    <div class="min-w-0 flex-1 sm:pt-5">
      <h3 class="flex items-center justify-between gap-3">{{ copy.concerns[concern.id].name }}<AnimatedIcon name="arrow" :size="22" /></h3>
      <p class="mt-1.5 hidden text-muted sm:block">{{ copy.concerns[concern.id].sub }}</p>
    </div>
  </NuxtLink>
</template>
