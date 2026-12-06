<script setup lang="ts">
const { copy, pathFor, business, locale, showLegalPages } = useSite()
const main = ['massages', 'concerns', 'prices', 'reviews', 'about', 'contact'] as const
const { reopen } = useConsent()
const info = computed(() => showLegalPages ? (['privacy', 'cookies', 'legal', 'credits'] as const) : (['credits'] as const))
</script>

<template>
  <footer class="bg-night pt-14 pb-32 md:pt-20 md:pb-14">
    <div class="wrap grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
      <div class="col-span-2 lg:col-span-1">
        <img src="/brand/logo-mark.svg" alt="" width="972" height="1076" class="mb-3 h-24 w-auto">
        <p class="wordmark text-[2.8rem]">Thianhom</p>
        <p class="mt-1 font-serif text-[1.15rem] italic text-heading">Thai yoga massage wellness</p>
        <p class="mt-3 max-w-[28ch] text-muted">{{ copy.ui.footer }}</p>
        <LanguageSwitch :context="copy.ui.info" placement="up" class="mt-5" />
      </div>
      <nav :aria-label="copy.ui.explore">
        <p class="mb-1 font-semibold text-heading">{{ copy.ui.explore }}</p>
        <ul><li v-for="key in main" :key="key"><NuxtLink :to="pathFor(key)" class="inline-flex min-h-12 min-w-12 items-center underline-offset-4 hover:underline">{{ copy.nav[key] }}</NuxtLink></li></ul>
      </nav>
      <nav :aria-label="copy.ui.info">
        <p class="mb-1 font-semibold text-heading">{{ copy.ui.info }}</p>
        <ul><li v-for="key in info" :key="key"><NuxtLink :to="pathFor(key)" class="inline-flex min-h-12 min-w-12 items-center hyphens-auto underline-offset-4 hover:underline">{{ copy.nav[key] }}</NuxtLink></li><li><button type="button" class="inline-flex min-h-12 items-center text-left underline-offset-4 hover:underline" @click="reopen">{{ copy.consent.settings }}</button></li></ul>
      </nav>
      <address class="col-span-2 not-italic lg:col-span-1">
        <p class="mb-3 font-semibold text-heading">{{ copy.nav.contact }}</p>
        <p>{{ business.street }}<br>{{ business.postalCode }} {{ business.city[locale] }}</p>
        <a :href="business.phoneUri" class="text-link whitespace-nowrap select-text">{{ business.phoneDisplay }}</a>
        <OpeningHours />
      </address>
    </div>
  </footer>
</template>
