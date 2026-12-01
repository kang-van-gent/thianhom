<script setup lang="ts">
/** Set this where a page has several switches, so screen readers can tell them apart. */
defineProps<{ context?: string }>()
const { copy, locale, alternatePath } = useSite()
const labels: Record<Locale, { short: string; full: string }> = {
  nl: { short: 'NL', full: 'Nederlands' },
  en: { short: 'EN', full: 'English' },
  th: { short: 'ไทย', full: 'ไทย' },
}
</script>

<template>
  <nav :aria-label="context ? `${copy.ui.language} (${context})` : copy.ui.language">
    <ul class="flex items-center rounded-full bg-mist p-1">
      <li v-for="code in LOCALES" :key="code">
        <NuxtLink
          :to="alternatePath(code)"
          :lang="LANGUAGE_TAG[code]"
          :hreflang="LANGUAGE_TAG[code]"
          :aria-label="labels[code].full"
          :aria-current="code === locale ? 'true' : undefined"
          class="flex min-h-11 min-w-11 items-center justify-center rounded-full px-2 text-base font-semibold text-heading transition-colors"
          :class="code === locale ? 'bg-navy' : 'hover:bg-sand'"
        >{{ labels[code].short }}</NuxtLink>
      </li>
    </ul>
  </nav>
</template>
