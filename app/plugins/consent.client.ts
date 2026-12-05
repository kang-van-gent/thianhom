// Shows the cookie banner when the visitor hasn't chosen yet. Consent defaults are set in <head>.
export default defineNuxtPlugin(() => {
  useConsent().init()
})
