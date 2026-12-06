<script setup lang="ts">
import type { Service } from '~/data/services'

defineProps<{ service: Service; compact?: boolean }>()
const { copy, locale } = useSite()

/** Whole amounts without cents: "€ 70" instead of "€ 70,00". */
const euro = (amount: number) => new Intl.NumberFormat({ nl: 'nl-BE', en: 'en-BE', th: 'th-TH' }[locale.value], {
  style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
}).format(amount)
</script>

<template>
  <ul v-if="service.prices.length" :class="compact ? 'space-y-1' : 'divide-y divide-line'">
    <li v-for="price in service.prices" :key="`${price.durationMinutes}-${price.people ?? 1}`" class="flex items-baseline justify-between gap-4" :class="compact ? '' : 'py-3'">
      <span class="min-w-0">
        {{ price.durationMinutes }} {{ copy.ui.minutes }}
        <!-- Duo on its own line, so the price never has to share the row with a long label -->
        <span v-if="price.people" class="block text-[0.89rem] text-muted">{{ copy.ui.duo }}</span>
      </span>
      <strong class="shrink-0 whitespace-nowrap text-heading tabular-nums">{{ euro(price.amountEUR) }}</strong>
    </li>
  </ul>
</template>
