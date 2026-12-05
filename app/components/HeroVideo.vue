<script setup lang="ts">
/**
 * Full-width background that switches between short silent clips.
 * Shows still pictures when video can't or shouldn't play.
 */
const SCENE_SECONDS = 8

const { copy } = useSite()
const { available } = useImages()
// The salon clip is made from a retouched photo, so it follows the same approval rule as the photos.
const scenes = [available('hero-salon') ? 'salon' : 'art', 'touch', 'candle'] as const
const posterOf = (scene: (typeof scenes)[number]) => scene === 'salon' ? 'hero-salon' : `poster-${scene}`

const root = ref<HTMLElement | null>(null)
const index = ref(0)
const playing = ref(false)
const allowVideo = ref(false)
const suffix = ref('')
/** Pictures and clips load only when needed: the current scene, then the next one shortly before it starts. */
const stills = ref([true, false, false])
const loaded = ref([false, false, false])
const started = ref([false, false, false])

const videos: (HTMLVideoElement | null)[] = []
const bars: (HTMLElement | null)[] = []
let timer: gsap.core.Tween | undefined
let pauseOld: gsap.core.Tween | undefined
let observer: IntersectionObserver | undefined
let onScreen = true

async function startClip(i: number) {
  if (!allowVideo.value) return
  loaded.value[i] = true
  await nextTick()
  const video = videos[i]
  if (!video || i !== index.value || !playing.value || !onScreen) return
  // Autoplay can be refused, for example in battery saver. The still picture then stays visible.
  try { await video.play() } catch { /* keep the still picture */ }
}

/** This is a clock for changing scenes, so it can't follow scrolling. */
function startTimer() {
  timer?.kill()
  bars.forEach(bar => bar && gsap.set(bar, { scaleX: 0 }))
  const bar = bars[index.value]
  if (!bar) return
  let preloaded = false
  timer = gsap.fromTo(bar, { scaleX: 0 }, {
    scaleX: 1, duration: SCENE_SECONDS, ease: 'none', paused: !playing.value || !onScreen,
    onUpdate() {
      if (preloaded || this.progress() < 0.5) return
      preloaded = true
      const next = (index.value + 1) % scenes.length
      stills.value[next] = true
      if (allowVideo.value) loaded.value[next] = true
    },
    onComplete: () => show((index.value + 1) % scenes.length),
  })
}

function show(i: number) {
  const previous = index.value
  index.value = i
  stills.value[i] = true
  if (previous !== i) {
    // Let the old clip finish fading out before pausing it.
    pauseOld?.kill()
    pauseOld = gsap.delayedCall(1.3, () => videos.forEach((video, v) => { if (v !== index.value) video?.pause() }))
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

function start() {
  if (!root.value) return
  const saveData = (navigator as any).connection?.saveData === true
  suffix.value = window.innerWidth < 768 ? '-sm' : ''
  allowVideo.value = canAnimate() && !saveData
  playing.value = allowVideo.value
  show(0)
  observer = new IntersectionObserver(([entry]) => {
    onScreen = !!entry?.isIntersecting
    sync()
  }, { threshold: 0.1 })
  observer.observe(root.value)
}

// The clips wait until the page has loaded, so they don't slow down the first picture.
onMounted(() => {
  if (document.readyState === 'complete') start()
  else window.addEventListener('load', start, { once: true })
})

onUnmounted(() => {
  window.removeEventListener('load', start)
  playing.value = false
  timer?.kill()
  pauseOld?.kill()
  observer?.disconnect()
})
</script>

<template>
  <div ref="root" class="overflow-hidden bg-navy">
    <div data-motion="hero" class="absolute inset-0">
      <div
        v-for="(scene, i) in scenes" :key="scene"
        class="absolute inset-0 transition-opacity duration-[1200ms] ease-in-out"
        :class="i === index ? 'opacity-100' : 'opacity-0'"
        :aria-hidden="i !== index"
      >
        <Pic v-if="stills[i]" :name="posterOf(scene)" :eager="i === 0" :decorative="scene !== 'salon'" sizes="100vw" class="absolute inset-0 h-full w-full object-cover" />
        <video
          v-if="loaded[i]" :ref="el => { videos[i] = el as HTMLVideoElement | null }"
          class="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
          :class="[started[i] ? 'opacity-100' : 'opacity-0', scene === 'salon' ? 'object-[62%_50%]' : 'object-[60%_50%]']"
          :src="`/video/${scene}${suffix}.mp4`" muted loop playsinline preload="auto" tabindex="-1" aria-hidden="true"
          @playing="started[i] = true"
        />
      </div>
    </div>
    <div class="hero-shade absolute inset-0" aria-hidden="true" />

    <div class="absolute inset-x-4 top-4 z-20 flex items-center justify-end gap-3 md:inset-x-6 overlay:top-auto overlay:bottom-5">
      <p v-if="scenes[index] !== 'salon'" class="rounded-button bg-night/70 px-3 py-1.5 text-[0.89rem] backdrop-blur-sm">{{ copy.ui.stock }}</p>
      <div class="flex items-center rounded-button bg-night/70 p-1 backdrop-blur-sm">
        <button
          v-for="(scene, i) in scenes" :key="scene" type="button"
          class="relative hidden min-h-12 items-center px-4 text-[0.95rem] font-medium text-heading lg:flex"
          :aria-label="`${copy.ui.scene}: ${copy.home.scenes[scene]}`" :aria-pressed="i === index" @click="show(i)"
        >
          {{ copy.home.scenes[scene] }}
          <span class="absolute inset-x-4 bottom-1.5 h-0.5 overflow-hidden bg-white/30"><span :ref="el => { bars[i] = el as HTMLElement | null }" class="block h-full origin-left scale-x-0 bg-sand" /></span>
        </button>
        <button type="button" class="flex size-12 items-center justify-center text-heading" :aria-label="playing ? copy.ui.pause : copy.ui.play" @click="toggle">
          <AnimatedIcon :name="playing ? 'pause' : 'play'" :size="22" />
        </button>
      </div>
    </div>
  </div>
</template>
