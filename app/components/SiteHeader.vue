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
  if (!canAnimate() || !dialog.value) return
  gsap.from(dialog.value, { autoAlpha: 0, duration: 0.2, clearProps: 'all' })
  gsap.from(dialog.value.querySelectorAll('[data-item]'), { y: 14, autoAlpha: 0, stagger: 0.035, duration: 0.35, clearProps: 'all' })
}
const closeMenu = () => dialog.value?.close()
watch(() => route.path, closeMenu)
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-night short:relative">
    <div class="mx-auto flex h-19 max-w-[1440px] items-center justify-between gap-3 px-4 md:h-[84px] md:px-6 xl:grid xl:grid-cols-[1fr_auto_1fr]">
      <NuxtLink :to="pathFor('index')" class="flex min-h-12 flex-col justify-center font-display leading-none text-heading xl:justify-self-start" aria-label="Thianhom Massage">
        <span class="text-[1.45rem] font-bold tracking-tight">Thianhom</span>
        <span class="mt-1 text-[0.89rem] font-medium">Massage</span>
      </NuxtLink>

      <nav class="hidden xl:block" :aria-label="copy.ui.mainNav">
        <ul class="flex items-center">
          <li v-for="link in links" :key="link.key">
            <NuxtLink
              :to="link.to"
              :aria-current="isActive(link.to) ? 'page' : undefined"
              class="flex min-h-12 items-center px-3 font-medium text-heading underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-2"
            >{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2 xl:justify-self-end">
        <LanguageSwitch placement="header" />
        <a :href="business.phoneUri" class="btn-call hidden !min-h-12 !px-4 md:inline-flex">
          <AnimatedIcon name="phone" :size="20" /><span class="whitespace-nowrap">{{ business.phoneDisplay }}</span>
          <span class="sr-only">{{ copy.ui.call }}</span>
        </a>
        <button type="button" class="btn-outline !min-h-12 !px-3 sm:!px-4 xl:hidden" aria-haspopup="dialog" :aria-expanded="open" @click="openMenu">
          <AnimatedIcon name="menu" :size="22" class="max-[359px]:!hidden" />{{ copy.ui.menu }}
        </button>
      </div>
    </div>

    <dialog ref="dialog" class="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-night p-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))]" :aria-label="copy.ui.mainNav" @close="open = false">
      <div class="flex items-center justify-between gap-3">
        <LanguageSwitch :context="copy.ui.menu" />
        <button type="button" class="btn-outline !min-h-12 !px-3.5" @click="closeMenu"><AnimatedIcon name="close" /><span class="sr-only">{{ copy.ui.closeMenu }}</span></button>
      </div>
      <ul class="mt-4">
        <li v-for="link in links" :key="link.key" data-item class="border-b border-line">
          <NuxtLink :to="link.to" class="flex min-h-17 items-center justify-between font-display text-[1.6rem] font-semibold text-heading" @click="closeMenu">
            {{ link.label }}<AnimatedIcon name="arrow" />
          </NuxtLink>
        </li>
      </ul>
      <div data-item class="mt-8"><CallButton /></div>
    </dialog>
  </header>
</template>
