<script setup lang="ts">
import type { Service } from '~/data/services'

defineProps<{ service: Service; compact?: boolean }>()
const { copy, locale } = useSite()
const euro = (amount: number) => new Intl.NumberFormat({ nl: 'nl-BE', en: 'en-BE', th: 'th-TH' }[locale.value], { style: 'currency', currency: 'EUR' }).format(amount)
</script>

<template>
  <ul v-if="service.prices.length" :class="compact ? '' : 'divide-y divide-line'">
    <li v-for="price in service.prices" :key="`${price.durationMinutes}-${price.people ?? 1}`" class="flex justify-between gap-6" :class="compact ? '' : 'py-3'">
      <span>{{ price.durationMinutes }} {{ copy.ui.minutes }}<template v-if="price.people"> · {{ copy.ui.duo }}</template></span><strong class="text-heading">{{ euro(price.amountEUR) }}</strong>
    </li>
  </ul>
</template>
