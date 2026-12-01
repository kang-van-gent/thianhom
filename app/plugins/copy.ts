import { loadCopy } from '~/composables/useSite'

/** Loads only the active language, before any page renders. */
export default defineNuxtPlugin(async () => {
  await loadCopy(localeFromPath(useRequestURL().pathname))
  addRouteMiddleware('copy', async (to) => { await loadCopy(localeFromPath(to.path)) }, { global: true })
})
