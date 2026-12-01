<script setup lang="ts">
const { copy, pathFor, business, locale, showLegalPages } = useSite()
const main = ['massages', 'concerns', 'prices', 'about', 'contact'] as const
const info = computed(() => showLegalPages ? (['privacy', 'cookies', 'legal', 'credits'] as const) : (['credits'] as const))
</script>

<template>
  <footer class="relative bg-navy pb-32 md:pb-12">
    <div class="wrap grid gap-10 border-t border-line pt-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
      <div>
        <p class="font-display text-[1.6rem] font-extrabold">Thianhom Massage</p>
        <p class="mt-3 max-w-[26ch]">{{ copy.ui.footer }}</p>
        <LanguageSwitch :context="copy.ui.info" class="mt-6 inline-block" />
      </div>
      <nav :aria-label="copy.ui.explore">
        <p class="mb-2 font-semibold text-candle">{{ copy.ui.explore }}</p>
        <ul><li v-for="key in main" :key="key"><NuxtLink :to="pathFor(key)" class="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{{ copy.nav[key] }}</NuxtLink></li></ul>
      </nav>
      <nav :aria-label="copy.ui.info">
        <p class="mb-2 font-semibold text-candle">{{ copy.ui.info }}</p>
        <ul><li v-for="key in info" :key="key"><NuxtLink :to="pathFor(key)" class="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{{ copy.nav[key] }}</NuxtLink></li></ul>
      </nav>
      <address class="not-italic">
        <p class="mb-2 font-semibold text-candle">{{ copy.nav.contact }}</p>
        <p>{{ business.street }}<br>{{ business.postalCode }} {{ business.city[locale] }}</p>
        <a :href="business.phoneUri" class="inline-flex min-h-12 items-center gap-2 text-[1.15rem] font-semibold select-text hover:underline">
          <AnimatedIcon name="phone" :size="22" />{{ business.phoneDisplay }}
        </a>
        <OpeningHours />
      </address>
    </div>
  </footer>
</template>
