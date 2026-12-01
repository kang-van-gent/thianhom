<script setup lang="ts">
/**
 * The site's signature: one fine line with a few points along it. It is inspired by the
 * body lines (sen) drawn at Wat Pho, and is purely decorative.
 */
withDefaults(defineProps<{ shape?: 'fall' | 'wave' | 'arc' }>(), { shape: 'fall' })
const shapes = {
  fall: { box: '0 0 300 800', d: 'M240 0C240 130 40 150 60 300S270 430 230 570 90 690 120 800', points: [[60, 300], [230, 570]] },
  wave: { box: '0 0 1200 160', d: 'M0 90C150 90 180 20 320 30S520 140 640 120 830 20 960 40 1110 100 1200 80', points: [[320, 30], [640, 120], [960, 40]] },
  arc: { box: '0 0 600 600', d: 'M0 520C120 560 250 500 260 380S120 190 230 110 520 130 600 0', points: [[260, 380], [230, 110]] },
} as const
</script>

<template>
  <svg data-motion="thread" :viewBox="shapes[shape].box" fill="none" class="pointer-events-none overflow-visible" aria-hidden="true">
    <path :d="shapes[shape].d" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
    <circle v-for="([x, y], i) in shapes[shape].points" :key="i" :cx="x" :cy="y" r="8" fill="var(--color-candle)" />
  </svg>
</template>
