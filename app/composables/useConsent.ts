/**
 * Cookie consent for Google Analytics (via Google Tag Manager).
 *
 * The Google tag itself is in <head> on every page (see nuxt.config.ts), with Google Consent
 * Mode v2 set to "denied" before it loads. So until the visitor clicks "Accept",
 * Google Analytics sets no cookies. This file shows the banner and passes the choice on.
 * The choice is kept in localStorage on this device only.
 */
type Choice = 'granted' | 'denied'
const KEY = 'thianhom-consent' // same key as in nuxt.config.ts

declare global {
  interface Window { dataLayer: unknown[] }
}

function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || []
  // GTM expects the `arguments` object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments)
}

const consentFor = (choice: Choice) => ({
  analytics_storage: choice,
  // No advertising on this site.
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
})

/** Removes Google Analytics cookies after a visitor withdraws consent. */
function clearAnalyticsCookies() {
  const domains = ['', location.hostname, `.${location.hostname.replace(/^www\./, '')}`]
  for (const name of document.cookie.split(';').map(c => c.split('=')[0]!.trim())) {
    if (!name.startsWith('_ga') && name !== '_gid') continue
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`
  }
}

export function useConsent() {
  const choice = useState<Choice | null>('consent-choice', () => null)
  const bannerOpen = useState('consent-banner', () => false)
  const { gtmId } = useRuntimeConfig().public

  /** Runs once in the browser, see plugins/consent.client.ts. */
  function init() {
    const stored = localStorage.getItem(KEY)
    if (stored === 'granted' || stored === 'denied') choice.value = stored
    else if (gtmId) bannerOpen.value = true
  }

  function decide(next: Choice) {
    localStorage.setItem(KEY, next)
    choice.value = next
    bannerOpen.value = false
    gtag('consent', 'update', consentFor(next))
    if (next === 'denied') clearAnalyticsCookies()
  }

  return { choice, bannerOpen, decide, init, reopen: () => { bannerOpen.value = true } }
}
