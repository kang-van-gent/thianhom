<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
const { copy, locale, pathFor } = useSite()
useHead({ title: () => `${copy.value.ui.notFoundTitle} | Thianhom Massage`, htmlAttrs: { lang: () => LANGUAGE_TAG[locale.value] }, meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <main class="on-photo page-hero section flex min-h-dvh items-center">
    <SectionBackground image="lotus-pink" layout="tall" eager />
    <div class="wrap photo-space">
      <div class="flex max-w-[32rem] flex-col items-start gap-5">
        <p class="font-display text-[1.45rem] font-bold text-heading">Thianhom Massage</p>
        <h1>{{ copy.ui.notFoundTitle }}</h1>
        <p class="lead">{{ copy.ui.notFoundText }}</p>
        <CallButton />
        <button type="button" class="text-link" @click="clearError({ redirect: pathFor('index') })">{{ copy.ui.backHome }}<AnimatedIcon name="arrow" /></button>
      </div>
    </div>
  </main>
</template>
