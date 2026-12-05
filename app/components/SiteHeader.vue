<script setup lang="ts">
const { copy, pathFor, business } = useSite()
const route = useRoute()
const dialog = ref<HTMLDialogElement | null>(null)
const open = ref(false)

const links = computed(() => (['massages', 'concerns', 'prices', 'about', 'contact'] as const)
  .map(key => ({ key, to: pathFor(key), label: copy.value.nav[key] })))
const isActive = (to: string) => `${route.path}/`.replace('//', '/').startsWith(to)

/* ---------- Mobile menu: wipes down from the top, links slide in one by one, and the reverse on close ---------- */
let menuMotion: gsap.core.Timeline | undefined

function openMenu() {
  const el = dialog.value
  if (!el) return
  menuMotion?.kill()
  el.showModal()
  open.value = true
  if (!canAnimate()) return
  menuMotion = gsap.timeline()
    .fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.55, ease: 'power4.inOut', clearProps: 'clipPath' })
    .fromTo(el.querySelectorAll('[data-item]'), { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.05, duration: 0.5, ease: 'power3.out', clearProps: 'all' }, 0.22)
}

function closeMenu() {
  const el = dialog.value
  if (!el?.open || el.dataset.closing) return
  if (!canAnimate()) return el.close()
  el.dataset.closing = '1'
  menuMotion?.kill()
  menuMotion = gsap.timeline({
    onComplete() {
      el.close()
      delete el.dataset.closing
      gsap.set([el, ...el.querySelectorAll('[data-item]')], { clearProps: 'all' })
    },
  })
    .to(el.querySelectorAll('[data-item]'), { y: -12, autoAlpha: 0, stagger: { each: 0.025, from: 'end' }, duration: 0.2, ease: 'power2.in' })
    .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.4, ease: 'power4.inOut' }, 0.08)
}
/** Escape: play the closing animation instead of the browser's instant close. */
function onCancel(event: Event) {
  event.preventDefault()
  closeMenu()
}
watch(() => route.path, closeMenu)

/* ---------- Navbar: hides while scrolling down, comes back when scrolling up, frosted once scrolled ---------- */
const header = ref<HTMLElement | null>(null)
const scrolled = ref(false)
const hidden = ref(false)
let lastY = 0
let ticking = false

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    ticking = false
    const y = Math.max(0, window.scrollY)
    scrolled.value = y > 8
    const keyboardInside = header.value?.contains(document.activeElement) ?? false
    // Small movements are ignored, so the bar doesn't flicker.
    if (Math.abs(y - lastY) < 6) return
    hidden.value = y > lastY && y > 160 && !open.value && !keyboardInside
    lastY = y
  })
}
onMounted(() => {
  lastY = window.scrollY
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  menuMotion?.kill()
})
</script>

<template>
  <header
    ref="header"
    class="sticky top-0 z-40 border-b transition-[translate,background-color,border-color,box-shadow] duration-500 ease-calm short:relative"
    :class="[
      scrolled ? 'border-line bg-night/80 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.55)] backdrop-blur-md' : 'border-transparent bg-night',
      hidden ? '-translate-y-full' : 'translate-y-0',
    ]"
    @focusin="hidden = false"
  >
    <div class="mx-auto flex h-19 max-w-[1440px] items-center justify-between gap-3 px-4 md:h-[84px] md:px-6 xl:grid xl:grid-cols-[1fr_auto_1fr]">
      <NuxtLink :to="pathFor('index')" class="flex min-h-12 min-w-0 items-center gap-2 md:gap-2.5 xl:justify-self-start" aria-label="Thianhom Massage">
        <img src="/brand/logo-mark.svg" alt="" width="972" height="1076" class="h-8 w-auto shrink-0 min-[360px]:h-10 md:h-12 xl:h-14">
        <span class="flex flex-col">
          <span class="wordmark whitespace-nowrap text-[1.45rem] min-[360px]:text-[1.75rem] min-[400px]:text-[2rem] md:text-[2.1rem] xl:text-[2.5rem]">Thianhom</span>
          <span class="-mt-0.5 pl-1 text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-heading md:text-[0.72rem]">Massage</span>
        </span>
      </NuxtLink>

      <nav class="hidden xl:block" :aria-label="copy.ui.mainNav">
        <ul class="flex items-center">
          <li v-for="link in links" :key="link.key">
            <NuxtLink
              :to="link.to"
              :aria-current="isActive(link.to) ? 'page' : undefined"
              class="nav-link relative flex min-h-12 items-center px-3 font-medium text-heading"
            >{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex shrink-0 items-center gap-2 xl:justify-self-end">
        <LanguageSwitch placement="header" />
        <a :href="business.phoneUri" class="btn-call hidden !min-h-12 !px-4 md:inline-flex">
          <AnimatedIcon name="phone" :size="20" /><span class="whitespace-nowrap">{{ business.phoneDisplay }}</span>
          <span class="sr-only">{{ copy.ui.call }}</span>
        </a>
        <button type="button" class="btn-outline !min-h-12 !min-w-12 whitespace-nowrap !px-3 sm:!px-4 xl:hidden" aria-haspopup="dialog" :aria-expanded="open" @click="openMenu">
          <AnimatedIcon name="menu" :size="22" /><span class="max-sm:sr-only">{{ copy.ui.menu }}</span>
        </button>
      </div>
    </div>

    <dialog ref="dialog" class="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-night p-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))]" :aria-label="copy.ui.mainNav" @close="open = false" @cancel="onCancel">
      <div class="flex items-center justify-between gap-3">
        <LanguageSwitch :context="copy.ui.menu" />
        <button type="button" class="btn-outline !min-h-12 !px-3.5" @click="closeMenu"><AnimatedIcon name="close" /><span class="sr-only">{{ copy.ui.closeMenu }}</span></button>
      </div>
      <ul class="mt-4">
        <li v-for="link in links" :key="link.key" data-item class="border-b border-line">
          <NuxtLink :to="link.to" class="group flex min-h-17 items-center justify-between font-display text-[1.6rem] font-semibold text-heading aria-[current]:text-gold" :aria-current="isActive(link.to) ? 'page' : undefined" @click="closeMenu">
            {{ link.label }}<AnimatedIcon name="arrow" class="transition-transform duration-300 ease-calm group-hover:translate-x-1.5 group-active:translate-x-1.5" />
          </NuxtLink>
        </li>
      </ul>
      <div data-item class="mt-8"><CallButton /></div>
    </dialog>
  </header>
</template>
