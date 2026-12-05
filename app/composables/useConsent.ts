/**
 * Cookie consent for Google Tag Manager (statistics).
 *
 * Google Tag Manager only loads after the visitor clicks "Accept" (Google Consent Mode v2,
 * "basic" setup). Before that, and after "Reject", no request goes to Google.
 * The choice is kept in localStorage on this device only.
 */
type Choice = 'granted' | 'denied'
const KEY = 'thianhom-consent'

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

let gtmLoaded = false
function loadGtm(id: string) {
  if (gtmLoaded || !id) return
  gtmLoaded = true
  window.dataLayer.push({ 'gtm.start': Date.now(), 'event': 'gtm.js' })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
}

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
    gtag('consent', 'default', { ...consentFor('denied'), wait_for_update: 500 })
    const stored = localStorage.getItem(KEY)
    if (stored === 'granted' || stored === 'denied') {
      choice.value = stored
      if (stored === 'granted') {
        gtag('consent', 'update', consentFor('granted'))
        loadGtm(gtmId)
      }
    }
    else if (gtmId) {
      bannerOpen.value = true
    }
  }

  function decide(next: Choice) {
    localStorage.setItem(KEY, next)
    choice.value = next
    bannerOpen.value = false
    gtag('consent', 'update', consentFor(next))
    if (next === 'granted') loadGtm(gtmId)
    else clearAnalyticsCookies()
  }

  return { choice, bannerOpen, decide, init, reopen: () => { bannerOpen.value = true } }
}
