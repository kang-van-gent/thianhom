<script setup lang="ts">
const { copy, business, locale } = useSite()
const order = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

// 1 January 2024 was a Monday, so it gives weekday names in any language.
const dayName = (day: string) => new Intl.DateTimeFormat(LANGUAGE_TAG[locale.value], { weekday: 'long', timeZone: 'UTC' })
  .format(new Date(Date.UTC(2024, 0, 1 + order.indexOf(day))))
</script>

<template>
  <div v-if="business.openingHours">
    <dl>
      <template v-for="slot in business.openingHours" :key="slot.days.join()">
        <div v-for="day in slot.days" :key="day" class="flex justify-between gap-6">
          <dt class="first-letter:uppercase">{{ dayName(day) }}</dt><dd>{{ slot.opens }}–{{ slot.closes }}</dd>
        </div>
      </template>
    </dl>
    <p>{{ copy.ui.hoursClosed }}</p>
  </div>
  <p v-else>{{ copy.ui.hoursCall }}</p>
</template>
