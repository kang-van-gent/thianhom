<script setup lang="ts">
import {
  Activity, Armchair, ArrowRight, ArrowUpRight, CalendarCheck, Check, ChevronDown, Clock, Droplets, Euro, Flower2,
  Footprints, Hand, HeartHandshake, Info, Map, MapPin, Menu, MessageCircle, Pause, PersonStanding, Phone, Play,
  ShieldCheck, Sprout, Waves, Wind, X,
} from '@lucide/vue'

type Move = 'ring' | 'nudge' | 'lift' | 'drop' | 'sway' | 'step' | 'beat' | 'turn' | 'none'

const icons = {
  activity: [Activity, 'beat'], armchair: [Armchair, 'drop'], arrow: [ArrowRight, 'nudge'], external: [ArrowUpRight, 'lift'],
  calendar: [CalendarCheck, 'drop'], check: [Check, 'beat'], chevron: [ChevronDown, 'none'], clock: [Clock, 'turn'],
  droplets: [Droplets, 'drop'], euro: [Euro, 'beat'], flower: [Flower2, 'sway'], footprints: [Footprints, 'step'],
  hand: [Hand, 'sway'], care: [HeartHandshake, 'beat'], info: [Info, 'beat'], map: [Map, 'drop'], pin: [MapPin, 'drop'],
  menu: [Menu, 'none'], message: [MessageCircle, 'beat'], pause: [Pause, 'none'], person: [PersonStanding, 'sway'],
  phone: [Phone, 'ring'], play: [Play, 'none'], shield: [ShieldCheck, 'beat'], sprout: [Sprout, 'sway'],
  waves: [Waves, 'nudge'], wind: [Wind, 'nudge'], close: [X, 'none'],
} as const

const props = withDefaults(defineProps<{ name: string; size?: number }>(), { size: 26 })
const entry = computed(() => (icons[props.name as keyof typeof icons] ?? icons.info) as readonly [any, Move])

const root = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined
let observer: IntersectionObserver | undefined
let host: Element | null = null

/** Each icon moves the way the real thing would: phones ring, pins drop, plants sway. */
function play() {
  const el = root.value
  if (!el || !canAnimate()) return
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
  const vars = moves[entry.value[1]]
  if (vars) ctx?.add(() => gsap.to(el, { ...vars, overwrite: true }))
}

function draw() {
  const shapes = root.value?.querySelectorAll('path, circle, line, rect, polyline, polygon, ellipse')
  if (!shapes?.length) return
  ctx?.add(() => gsap.fromTo(shapes, { drawSVG: '0%' }, {
    drawSVG: '100%', duration: 0.9, stagger: 0.08, ease: 'power2.inOut', onComplete: play,
    clearProps: 'strokeDasharray,strokeDashoffset',
  }))
}

onMounted(() => {
  const el = root.value
  if (!el || entry.value[1] === 'none') return
  ctx = gsap.context(() => {})
  host = el.closest('a, button, summary, [data-icon-host]')
  host?.addEventListener('pointerenter', play)
  host?.addEventListener('focusin', play)
  if (!canAnimate()) return
  observer = new IntersectionObserver(([hit]) => {
    if (!hit?.isIntersecting) return
    observer?.disconnect()
    draw()
  }, { threshold: 0.6 })
  observer.observe(el)
})

onUnmounted(() => {
  observer?.disconnect()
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
