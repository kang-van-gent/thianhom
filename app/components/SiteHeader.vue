<script setup lang="ts">
const { copy, pathFor, business } = useSite()
const route = useRoute()
const dialog = ref<HTMLDialogElement | null>(null)
const open = ref(false)

const links = computed(() => (['massages', 'concerns', 'prices', 'about', 'contact'] as const)
  .map(key => ({ key, to: pathFor(key), label: copy.value.nav[key] })))
const isActive = (to: string) => `${route.path}/`.replace('//', '/').startsWith(to)

function openMenu() {
  dialog.value?.showModal()
  open.value = true
  smoothScroll.lenis?.stop()
  if (!canAnimate() || !dialog.value) return
  gsap.fromTo(dialog.value, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, clearProps: 'clipPath' })
  gsap.from(dialog.value.querySelectorAll('[data-item]'), { y: 26, autoAlpha: 0, stagger: 0.05, duration: 0.5, delay: 0.12, clearProps: 'all' })
}
// Also runs when the menu is closed with the Escape key.
function onClose() {
  open.value = false
  smoothScroll.lenis?.start()
}
const closeMenu = () => dialog.value?.close()
watch(() => route.path, closeMenu)
</script>

<template>
  <header class="sticky top-0 z-40 bg-navy">
    <div class="mx-auto flex min-h-20 max-w-[1500px] items-center justify-between gap-3 px-4 md:px-6">
      <NuxtLink :to="pathFor('index')" class="flex min-h-12 flex-col justify-center font-display leading-none text-heading" aria-label="Thianhom Massage">
        <span class="text-[1.5rem] font-extrabold tracking-tight">Thianhom</span>
        <span class="mt-1 text-[0.95rem] font-semibold">Massage</span>
      </NuxtLink>

      <nav class="hidden xl:block" :aria-label="copy.ui.mainNav">
        <ul class="flex items-center">
          <li v-for="link in links" :key="link.key">
            <NuxtLink
              :to="link.to"
              :aria-current="isActive(link.to) ? 'page' : undefined"
              class="flex min-h-12 items-center px-3 text-[1.03rem] font-semibold text-heading decoration-candle decoration-[3px] underline-offset-8 hover:underline aria-[current]:underline"
            >{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2 md:gap-3">
        <LanguageSwitch class="hidden sm:block" />
        <a :href="business.phoneUri" class="btn-call hidden !px-5 md:inline-flex">
          <AnimatedIcon name="phone" :size="22" /><span class="whitespace-nowrap">{{ business.phoneLocal }}</span>
          <span class="sr-only">{{ copy.ui.call }}</span>
        </a>
        <button type="button" class="btn !px-5 bg-mist text-heading hover:bg-sand xl:hidden" aria-haspopup="dialog" :aria-expanded="open" @click="openMenu">
          <AnimatedIcon name="menu" />{{ copy.ui.menu }}
        </button>
      </div>
    </div>

    <dialog ref="dialog" class="menu m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-navy p-5 text-ink" :aria-label="copy.ui.mainNav" data-lenis-prevent @close="onClose">
      <div class="flex items-center justify-between gap-3">
        <LanguageSwitch :context="copy.ui.menu" />
        <button type="button" class="btn !px-5 bg-mist text-heading" @click="closeMenu"><AnimatedIcon name="close" /><span class="sr-only sm:not-sr-only">{{ copy.ui.closeMenu }}</span></button>
      </div>
      <ul class="mt-6">
        <li v-for="link in links" :key="link.key" data-item class="border-b border-line">
          <NuxtLink :to="link.to" class="flex min-h-18 items-center justify-between font-display text-[1.55rem] font-bold text-heading" @click="closeMenu">
            {{ link.label }}<AnimatedIcon name="arrow" />
          </NuxtLink>
        </li>
      </ul>
      <div data-item class="mt-8"><CallButton class="w-full" /></div>
    </dialog>
  </header>
</template>
