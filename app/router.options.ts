import type { RouterConfig } from '@nuxt/schema'

/**
 * Page changes happen behind the curtain, so app.vue restores the scroll position
 * once the old page is gone. Only links within a page scroll straight away.
 */
export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    if (to.path === from.path) return to.hash ? { el: to.hash, top: 110 } : (savedPosition ?? false)
    if (import.meta.client) pendingScroll.top = savedPosition?.top ?? 0
    return false
  },
}
