<script setup lang="ts">
const props = defineProps<{ page: 'privacy' | 'cookies' | 'legal' }>()
const { copy, business, showLegalPages } = useSite()
if (!showLegalPages) throw createError({ statusCode: 404, fatal: true })

const doc = computed(() => copy.value.legalPages[props.page])
usePageSeo({ title: `${doc.value.title} | Thianhom Massage`, description: doc.value.blocks[0]!.p, noindex: true })
</script>

<template>
  <PageShell>
    <section class="wrap pt-4 pb-24">
      <Breadcrumbs :items="[{ label: doc.title }]" />
      <h1 class="mt-3">{{ doc.title }}</h1>
      <div v-for="block in doc.blocks" :key="block.h" class="mt-10 max-w-[65ch]"><h2 class="!text-[1.5rem]">{{ block.h }}</h2><p class="mt-3">{{ block.p }}</p></div>
      <dl v-if="page === 'legal' && business.legal" class="mt-10">
        <dt class="font-semibold">{{ copy.legalPages.entity }}</dt><dd>{{ business.legal.entity }}</dd>
        <dt class="mt-4 font-semibold">{{ copy.legalPages.number }}</dt><dd>{{ business.legal.enterpriseNumber }}</dd>
        <dt class="mt-4 font-semibold">E-mail</dt><dd>{{ business.legal.email }}</dd>
      </dl>
    </section>
  </PageShell>
</template>
