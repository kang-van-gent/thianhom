<script setup lang="ts">
import credits from '~/data/credits.json'

const { copy } = useSite()
usePageSeo({ title: `${copy.value.credits.title} | Thianhom Massage`, description: copy.value.credits.intro, noindex: true })

/** "CC BY-SA 4.0" becomes the link to that licence's text. */
function licenseUrl(license: string) {
  if (license === 'CC0') return 'https://creativecommons.org/publicdomain/zero/1.0/'
  const match = license.match(/^CC (BY(?:-SA)?) (\d\.\d)$/)
  return match ? `https://creativecommons.org/licenses/${match[1]!.toLowerCase()}/${match[2]}/` : undefined
}
</script>

<template>
  <PageShell>
    <PageHero :title="copy.credits.title" image="watpho-figures" :crumbs="[{ label: copy.credits.title }]" compact />
    <section class="wrap pt-4 pb-24">
      <p class="mt-6 max-w-[65ch]">{{ copy.credits.intro }}</p>
      <p class="mt-4 max-w-[65ch]">{{ copy.credits.video }} <a href="https://mixkit.co/license/" target="_blank" rel="noopener" class="underline">mixkit.co/license<span class="sr-only"> {{ copy.ui.newTab }}</span></a></p>
      <ul class="mt-10 divide-y divide-line">
        <li v-for="credit in credits" :key="credit.id" class="py-4 [overflow-wrap:anywhere]">
          <a :href="credit.source" target="_blank" rel="noopener" class="font-semibold text-heading underline underline-offset-4">{{ credit.title }}</a>
          {{ copy.credits.by }} {{ credit.author }},
          <a v-if="licenseUrl(credit.license)" :href="licenseUrl(credit.license)" target="_blank" rel="noopener" class="underline">{{ credit.license }}</a>
          <span v-else>{{ credit.license }}</span>
        </li>
      </ul>
    </section>
  </PageShell>
</template>
