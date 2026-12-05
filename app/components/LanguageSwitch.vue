<script setup lang="ts">
/**
 * Language dropdown. It's a native <details> with normal links, so it works with a keyboard
 * and without JavaScript, and search engines can follow the links.
 */
const props = withDefaults(defineProps<{
  /** Set this where a page has several, so screen readers can tell them apart. */
  context?: string
  /** `header` lines the list up with the right side of the header. `up` opens it upwards. */
  placement?: 'header' | 'down' | 'up'
}>(), { placement: 'down' })

const { copy, locale, alternatePath } = useSite()
const route = useRoute()
const root = ref<HTMLDetailsElement | null>(null)

const labels: Record<Locale, { short: string; full: string }> = {
  nl: { short: 'NL', full: 'Nederlands' },
  en: { short: 'EN', full: 'English' },
  th: { short: 'ไทย', full: 'ไทย' },
}
const panelPosition = computed(() => ({
  header: 'top-full right-4 sm:right-0 sm:mt-2',
  down: 'top-full left-0 mt-2',
  up: 'bottom-full left-0 mb-2',
}[props.placement]))

function close() {
  if (root.value) root.value.open = false
}
function onEscape(event: KeyboardEvent) {
  if (!root.value?.open) return
  // Only close this list, not the menu around it.
  event.preventDefault()
  event.stopPropagation()
  close()
  root.value.querySelector('summary')?.focus()
}
function onFocusOut(event: FocusEvent) {
  if (event.relatedTarget && !root.value?.contains(event.relatedTarget as Node)) close()
}
function onPointerDown(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) close()
}

watch(() => route.path, close)
onMounted(() => document.addEventListener('pointerdown', onPointerDown))
onUnmounted(() => document.removeEventListener('pointerdown', onPointerDown))
</script>

<template>
  <nav :aria-label="context ? `${copy.ui.language} (${context})` : copy.ui.language">
    <details ref="root" class="lang w-fit" :class="placement === 'header' ? 'sm:relative' : 'relative'" @keydown.esc="onEscape" @focusout="onFocusOut">
      <summary class="tap flex min-h-12 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-button border border-control px-2.5 font-semibold text-heading sm:gap-2 sm:px-3.5" :aria-label="`${copy.ui.language}: ${labels[locale].full}`">
        <AnimatedIcon name="languages" :size="20" :class="{ 'max-sm:!hidden': placement === 'header' }" />
        {{ labels[locale].short }}
        <AnimatedIcon name="chevron" :size="18" class="faq-chevron" />
      </summary>
      <ul class="absolute z-50 w-60 rounded-image border border-line bg-navy-soft p-2" :class="panelPosition">
        <li v-for="code in LOCALES" :key="code">
          <NuxtLink
            :to="alternatePath(code)"
            :lang="LANGUAGE_TAG[code]"
            :hreflang="LANGUAGE_TAG[code]"
            :aria-current="code === locale ? 'true' : undefined"
            class="flex min-h-14 items-center justify-between gap-4 rounded-button px-4 text-heading hover:bg-navy"
            :class="{ 'font-bold': code === locale }"
            @click="close"
          >{{ labels[code].full }}<AnimatedIcon v-if="code === locale" name="check" :size="22" /></NuxtLink>
        </li>
      </ul>
    </details>
  </nav>
</template>
