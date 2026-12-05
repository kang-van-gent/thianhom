// Sets Google Consent Mode to "denied" before anything else, then applies a stored choice.
export default defineNuxtPlugin(() => {
  useConsent().init()
})
