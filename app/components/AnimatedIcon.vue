<script setup lang="ts">
import {
  Activity, Armchair, ArrowRight, ArrowUpRight, CalendarCheck, Check, ChevronDown, Clock, Droplets, Euro, Flower2,
  Footprints, Hand, HeartHandshake, Info, Languages, Map, MapPin, Menu, MessageCircle, Pause, PersonStanding, Phone, Play,
  ShieldCheck, Sprout, Waves, Wind, X,
} from '@lucide/vue'

type Move = 'ring' | 'nudge' | 'lift' | 'drop' | 'sway' | 'step' | 'beat' | 'turn' | 'none'

const icons = {
  activity: [Activity, 'beat'], armchair: [Armchair, 'drop'], arrow: [ArrowRight, 'nudge'], external: [ArrowUpRight, 'lift'],
  calendar: [CalendarCheck, 'drop'], check: [Check, 'beat'], chevron: [ChevronDown, 'none'], clock: [Clock, 'turn'],
  droplets: [Droplets, 'drop'], euro: [Euro, 'beat'], flower: [Flower2, 'sway'], footprints: [Footprints, 'step'],
  hand: [Hand, 'sway'], care: [HeartHandshake, 'beat'], info: [Info, 'beat'], languages: [Languages, 'beat'], map: [Map, 'drop'], pin: [MapPin, 'drop'],
  menu: [Menu, 'none'], message: [MessageCircle, 'beat'], pause: [Pause, 'none'], person: [PersonStanding, 'sway'],
  phone: [Phone, 'ring'], play: [Play, 'none'], shield: [ShieldCheck, 'beat'], sprout: [Sprout, 'sway'],
  waves: [Waves, 'nudge'], wind: [Wind, 'nudge'], close: [X, 'none'],
} as const

const props = withDefaults(defineProps<{ name: string; size?: number }>(), { size: 26 })
const entry = computed(() => (icons[props.name as keyof typeof icons] ?? icons.info) as readonly [any, Move])

const root = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined
let host: Element | null = null

/** Each icon moves the way the real thing would: phones ring, pins drop, plants sway. */
const moves: Record<Move, gsap.TweenVars | null> = {
  ring: { keyframes: { rotation: [0, -16, 14, -12, 9, -5, 0] }, duration: 0.9, ease: 'sine.inOut' },
  nudge: { keyframes: { x: [0, 6, 0] }, duration: 0.6, ease: 'sine.inOut' },
  lift: { keyframes: { x: [0, 3, 0], y: [0, -3, 0] }, duration: 0.6, ease: 'sine.inOut' },
  drop: { keyframes: { y: [0, -7, 0, -2, 0] }, duration: 0.8, ease: 'sine.inOut' },
  sway: { keyframes: { rotation: [0, 9, -7, 4, 0] }, duration: 1.3, ease: 'sine.inOut', transformOrigin: '50% 100%' },
  step: { keyframes: { y: [0, -5, 0, -5, 0], rotation: [0, -5, 0, 5, 0] }, duration: 1, ease: 'sine.inOut' },
  beat: { keyframes: { scale: [1, 1.14, 1, 1.07, 1] }, duration: 0.9, ease: 'sine.inOut' },
  turn: { keyframes: { rotation: [0, 180, 360] }, duration: 1.2, ease: 'power2.inOut' },
  none: null,
}

/** Hover and keyboard focus respond to a person, not to scrolling, so this isn't scrubbed. It moves the wrapper. */
function play() {
  const vars = moves[entry.value[1]]
  if (vars && root.value && canAnimate()) ctx?.add(() => gsap.to(root.value, { ...vars, overwrite: true }))
}

/** Scrolling draws the icon and then plays its movement. It moves the svg, so it never clashes with hover. */
function drawOnScroll(el: HTMLElement, vars: gsap.TweenVars) {
  const svg = el.querySelector('svg')
  const shapes = el.querySelectorAll('path, circle, line, rect, polyline, polygon, ellipse')
  if (!svg || !shapes.length) return
  gsap.timeline({ scrollTrigger: { trigger: el, start: 'clamp(top 96%)', end: 'clamp(top 60%)', scrub: true } })
    .fromTo(shapes, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1, stagger: 0.1, ease: 'none' })
    .to(svg, { ...vars, duration: 1 })
}

onMounted(() => {
  const el = root.value
  const vars = moves[entry.value[1]]
  if (!el || !vars) return
  ctx = gsap.context(() => {})
  host = el.closest('a, button, summary, [data-icon-host]')
  host?.addEventListener('pointerenter', play)
  host?.addEventListener('focusin', play)

  // Icons in the header, menus and dialogs don't scroll with the page, so they are simply shown.
  const scrolls = el.closest('main') && !el.closest('dialog, details') && el.getClientRects().length > 0
  if (canAnimate() && scrolls && !onFirstScreen(el)) ctx.add(() => drawOnScroll(el, vars))
})

onUnmounted(() => {
  host?.removeEventListener('pointerenter', play)
  host?.removeEventListener('focusin', play)
  ctx?.revert()
})
</script>

<template>
  <span ref="root" class="inline-flex shrink-0" aria-hidden="true">
    <component :is="entry[0]" :size="size" :stroke-width="1.9" />
  </span>
</template>
