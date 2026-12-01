<script setup lang="ts">
/** Switches between short silent clips. Falls back to still pictures when video can't or shouldn't play. */
const SCENE_SECONDS = 8
const scenes = ['touch', 'art', 'candle'] as const

const { copy } = useSite()
const root = ref<HTMLElement | null>(null)
const index = ref(0)
const playing = ref(false)
const allowVideo = ref(false)
const suffix = ref('')
/** Clips load only when needed: the current one, plus the next one shortly before it starts. */
const loaded = ref<boolean[]>([false, false, false])
const started = ref<boolean[]>([false, false, false])

const videos: (HTMLVideoElement | null)[] = []
const bars: (HTMLElement | null)[] = []
let timer: gsap.core.Tween | undefined
let observer: IntersectionObserver | undefined
let onScreen = true

async function startClip(i: number) {
  if (!allowVideo.value) return
  loaded.value[i] = true
  await nextTick()
  const video = videos[i]
  if (!video || i !== index.value || !playing.value) return
  // Autoplay can be refused, for example in battery saver. The still picture then stays visible.
  try { await video.play() } catch { /* keep the still picture */ }
}

function startTimer() {
  timer?.kill()
  bars.forEach(bar => bar && gsap.set(bar, { scaleX: 0 }))
  const bar = bars[index.value]
  if (!bar) return
  let preloaded = false
  timer = gsap.fromTo(bar, { scaleX: 0 }, {
    scaleX: 1, duration: SCENE_SECONDS, ease: 'none', paused: !playing.value || !onScreen,
    onUpdate() {
      if (!preloaded && allowVideo.value && this.progress() > 0.5) {
        preloaded = true
        loaded.value[(index.value + 1) % scenes.length] = true
      }
    },
    onComplete: () => show((index.value + 1) % scenes.length),
  })
}

function show(i: number) {
  const previous = index.value
  index.value = i
  if (previous !== i) {
    // Let the old clip finish fading out before pausing it.
    gsap.delayedCall(1.3, () => { if (index.value !== previous) videos[previous]?.pause() })
    if (videos[i]) videos[i]!.currentTime = 0
  }
  startTimer()
  if (playing.value && onScreen) startClip(i)
}

function sync() {
  if (playing.value && onScreen) {
    timer?.resume()
    startClip(index.value)
  }
  else {
    timer?.pause()
    videos.forEach(video => video?.pause())
  }
}

function toggle() {
  playing.value = !playing.value
  // Pressing play is a clear choice, so it overrides reduced motion and data saver.
  if (playing.value) allowVideo.value = true
  sync()
}

onMounted(() => {
  const saveData = (navigator as any).connection?.saveData === true
  suffix.value = window.innerWidth < 768 ? '-sm' : ''
  allowVideo.value = canAnimate() && !saveData
  playing.value = allowVideo.value
  show(0)
  observer = new IntersectionObserver(([entry]) => {
    onScreen = !!entry?.isIntersecting
    sync()
  }, { threshold: 0.1 })
  if (root.value) observer.observe(root.value)
})

onUnmounted(() => {
  playing.value = false
  timer?.kill()
  observer?.disconnect()
})
</script>

<template>
  <div ref="root" class="relative h-full overflow-hidden rounded-[1.6rem] bg-sand md:rounded-sheet">
    <div data-hero-media class="absolute inset-0">
      <div
        v-for="(scene, i) in scenes" :key="scene"
        class="absolute inset-0 transition-opacity duration-[1200ms] ease-in-out"
        :class="i === index ? 'opacity-100' : 'opacity-0'"
        :aria-hidden="i !== index"
      >
        <Pic :name="`poster-${scene}`" :eager="i === 0" sizes="100vw" class="absolute inset-0 h-full w-full object-cover" />
        <video
          v-if="loaded[i]" :ref="el => { videos[i] = el as HTMLVideoElement | null }"
          class="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
          :class="started[i] ? 'opacity-100' : 'opacity-0'"
          :src="`/video/${scene}${suffix}.mp4`" muted loop playsinline preload="auto" tabindex="-1" aria-hidden="true"
          @playing="started[i] = true"
        />
      </div>
    </div>

    <div class="absolute right-3 bottom-12 flex items-center gap-1 rounded-full bg-navy p-1.5 text-heading lg:right-5 lg:bottom-5">
      <button
        v-for="(label, i) in copy.home.scenes" :key="label" type="button"
        class="relative flex min-h-12 min-w-12 items-center justify-center rounded-full px-3 text-base font-semibold hover:bg-navy-soft md:px-4"
        :aria-label="`${copy.ui.scene}: ${label}`" :aria-pressed="i === index" @click="show(i)"
      >
        <span class="hidden md:inline">{{ label }}</span>
        <span class="absolute inset-x-3 bottom-[1.35rem] h-1 overflow-hidden rounded-full bg-white/30 md:inset-x-4 md:bottom-1.5">
          <span :ref="el => { bars[i] = el as HTMLElement | null }" class="block h-full origin-left scale-x-0 rounded-full bg-candle" />
        </span>
      </button>
      <button type="button" class="flex size-12 items-center justify-center rounded-full bg-candle text-heading hover:bg-candle-soft" :aria-label="playing ? copy.ui.pause : copy.ui.play" @click="toggle">
        <AnimatedIcon :name="playing ? 'pause' : 'play'" :size="22" />
      </button>
    </div>
  </div>
</template>
