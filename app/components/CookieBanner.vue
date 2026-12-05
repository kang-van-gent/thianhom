<script setup lang="ts">
/** Asks for consent before statistics load. "Reject" is exactly as easy as "Accept". */
const { copy, pathFor, showLegalPages } = useSite()
const { bannerOpen, decide } = useConsent()
</script>

<template>
  <Transition
    enter-active-class="transition duration-500 ease-calm" enter-from-class="translate-y-6 opacity-0"
    leave-active-class="transition duration-300 ease-in" leave-to-class="translate-y-6 opacity-0"
  >
    <section
      v-if="bannerOpen" role="region" :aria-label="copy.consent.title"
      class="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-[44rem] rounded-image border border-line bg-navy-soft p-5 shadow-[0_20px_50px_-15px_rgb(0_0_0/0.7)] max-md:p-4 md:inset-x-6 md:p-6"
    >
      <h2 class="!font-display !text-[1.05rem] !font-semibold md:!text-[1.15rem]">{{ copy.consent.title }}</h2>
      <p class="mt-1.5 text-[0.9rem] leading-snug md:text-[0.95rem]">
        {{ copy.consent.text }}
        <NuxtLink v-if="showLegalPages" :to="pathFor('cookies')" class="font-semibold text-heading underline underline-offset-4">{{ copy.consent.more }}</NuxtLink>
      </p>
      <div class="mt-3.5 grid grid-cols-2 gap-3">
        <button type="button" class="btn-outline !min-h-12" @click="decide('denied')">{{ copy.consent.reject }}</button>
        <button type="button" class="btn-call !min-h-12" @click="decide('granted')">{{ copy.consent.accept }}</button>
      </div>
    </section>
  </Transition>
</template>
