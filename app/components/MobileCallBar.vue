<script setup lang="ts">
const { copy, business } = useSite()

/**
 * Call and directions, always within thumb reach. The bar makes way for the page's own
 * call buttons: it appears after the first one and leaves at the final one.
 */
const visible = ref(false)
function update() {
  const finalCall = document.querySelector('[data-final-call]')
  const reachedEnd = !!finalCall && finalCall.getBoundingClientRect().top < window.innerHeight - 60
  visible.value = window.scrollY > 420 && !reachedEnd
}
onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', update))
</script>

<template>
  <div
    class="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-night px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] transition-[translate,visibility] duration-200 ease-calm md:hidden"
    :class="visible ? 'translate-y-0' : 'invisible translate-y-full'"
  >
    <a :href="business.phoneUri" class="btn-call flex-1 !px-3 !py-1.5">
      <AnimatedIcon name="phone" />
      <span class="leading-snug">{{ copy.ui.callShort }}<span class="block whitespace-nowrap">{{ business.phoneDisplay }}</span></span>
    </a>
    <a :href="business.directionsUrl" target="_blank" rel="noopener" class="tap relative flex min-h-14 min-w-14 shrink-0 flex-col items-center justify-center rounded-button px-2.5 text-base leading-tight font-semibold text-heading">
      <!-- The narrowest phones only have room for the icon -->
      <AnimatedIcon name="pin" :size="24" /><span class="max-[374px]:sr-only">{{ copy.ui.routeShort }}</span><span class="sr-only"> {{ copy.ui.newTab }}</span>
    </a>
  </div>
</template>
