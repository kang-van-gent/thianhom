<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
const { copy, locale, pathFor } = useSite()
useHead({ title: () => `${copy.value.ui.notFoundTitle} | Thianhom Massage`, htmlAttrs: { lang: () => LANGUAGE_TAG[locale.value] }, meta: [{ name: 'robots', content: 'noindex' }] })
onMounted(() => document.documentElement.classList.remove('motion-pending'))
</script>

<template>
  <main class="wrap flex min-h-dvh flex-col items-start justify-center gap-6 py-16">
    <p class="font-display text-[1.5rem] font-extrabold text-heading">Thianhom Massage</p>
    <h1>{{ copy.ui.notFoundTitle }}</h1>
    <p class="text-[1.2rem]">{{ copy.ui.notFoundText }}</p>
    <CallButton />
    <button type="button" class="text-link" @click="clearError({ redirect: pathFor('index') })">{{ copy.ui.backHome }}<AnimatedIcon name="arrow" /></button>
  </main>
</template>
