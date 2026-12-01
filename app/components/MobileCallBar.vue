<script setup lang="ts">
const { copy, business } = useSite()

// Every page opens with its own call button. The bar takes over after scrolling past it.
const visible = ref(false)
const update = () => { visible.value = window.scrollY > 420 }
onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', update))
</script>

<template>
  <div
    class="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-navy px-4 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] transition-[translate,visibility] duration-500 ease-calm md:hidden"
    :class="visible ? 'translate-y-0' : 'invisible translate-y-full'"
  >
    <a :href="business.phoneUri" class="btn-call w-full !px-4">
      <AnimatedIcon name="phone" /><span>{{ copy.ui.callShort }}</span><span class="whitespace-nowrap">{{ business.phoneLocal }}</span>
    </a>
  </div>
</template>
