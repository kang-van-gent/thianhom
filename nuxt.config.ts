import tailwindcss from '@tailwindcss/vite'
import { readdir, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { business } from './app/data/business'
import { previewApproved, previewFiles, type PhotoId } from './app/data/salon-approval'

// Unapproved legal pages return 404 on the live site, so the build must skip them too.
const isLive = process.env.NUXT_PUBLIC_SITE_STAGE === 'live'
const hideLegalPages = isLive && !business.legalPagesApproved

// Google Tag Manager container. Set NUXT_PUBLIC_GTM_ID='' when building to switch it off.
const gtmId = process.env.NUXT_PUBLIC_GTM_ID ?? 'GTM-TL2NGBH5'
const consentKey = 'thianhom-consent' // same key as app/composables/useConsent.ts
/**
 * Runs before the Google tag. Consent Mode v2 starts as "denied", so Google Analytics sets no
 * cookies until the visitor clicks "Accept" in the banner. A stored "Accept" applies straight away.
 */
const consentDefault = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var c=null;try{c=localStorage.getItem('${consentKey}')}catch(e){}
gtag('consent','default',{analytics_storage:c==='granted'?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('js',new Date());`

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

  runtimeConfig: {
    public: {
      // 'preview' shows every candidate page and adds noindex everywhere.
      // 'live' shows only owner-approved content. Set NUXT_PUBLIC_SITE_STAGE=live at launch.
      siteStage: 'preview',
      // Final domain without trailing slash, e.g. NUXT_PUBLIC_SITE_URL=https://your-domain.be
      siteUrl: 'https://thianhommassage.be',
      // Google Tag Manager container, see `gtmId` above.
      gtmId,
    },
  },

  i18n: {
    strategy: 'prefix',
    defaultLocale: 'nl',
    trailingSlash: true,
    detectBrowserLanguage: false,
    locales: [
      { code: 'nl', language: 'nl-BE', name: 'Nederlands' },
      { code: 'en', language: 'en', name: 'English' },
      { code: 'th', language: 'th-TH', name: 'ไทย' },
    ],
    customRoutes: 'config',
    pages: {
      'massages': { nl: '/massages', en: '/massages', th: '/massages' },
      'massages-slug': { nl: '/massages/[slug]', en: '/massages/[slug]', th: '/massages/[slug]' },
      'concerns': { nl: '/klachten', en: '/body-concerns', th: '/body-concerns' },
      'concerns-slug': { nl: '/klachten/[slug]', en: '/body-concerns/[slug]', th: '/body-concerns/[slug]' },
      'about': { nl: '/over-ons', en: '/about', th: '/about' },
      'prices': { nl: '/prijzen', en: '/prices', th: '/prices' },
      'contact': { nl: '/contact', en: '/contact', th: '/contact' },
      'privacy': { nl: '/privacy', en: '/privacy', th: '/privacy' },
      'cookies': { nl: '/cookies', en: '/cookies', th: '/cookies' },
      'legal': { nl: '/bedrijfsgegevens', en: '/legal-notice', th: '/legal-notice' },
      'credits': { nl: '/beeldverantwoording', en: '/image-credits', th: '/image-credits' },
    },
  },

  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'color-scheme', content: 'dark' },
        { name: 'theme-color', content: '#0D1C31' },
      ],
      // The Google tag, right at the start of <head> on every page, as Google asks.
      script: gtmId
        ? [
            { innerHTML: consentDefault, tagPriority: -20 },
            { src: `https://www.googletagmanager.com/gtm.js?id=${gtmId}`, async: true, tagPriority: -10 },
          ]
        : [],
      link: [
        // Google needs a square icon that is a multiple of 48px, so the header logo (not square) isn't used here.
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/brand/icon-192.png' },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/brand/icon-48.png' },
        { rel: 'icon', type: 'image/svg+xml', href: '/brand/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },

  hooks: {
    // Hiding an unapproved photo or video on the page isn't enough: its file could still be opened directly.
    // This removes those files from live builds.
    async 'nitro:build:public-assets'(nitro) {
      if (!isLive) return
      const hidden = (Object.keys(previewApproved) as PhotoId[]).filter(id => !previewApproved[id]).flatMap(id => previewFiles[id])
      for (const name of ['images/salon', 'video']) {
        const folder = join(nitro.options.output.publicDir, name)
        for (const file of await readdir(folder).catch(() => [])) {
          if (hidden.includes(file.replace(/(-\d+)?\.(avif|webp|jpg|mp4)$/, ''))) await rm(join(folder, file))
        }
      }
    },
  },

  // A real permanent redirect for the homepage, so Google moves its ranking and favicon to /nl/.
  // public/index.html stays as a fallback for hosts that ignore route rules.
  routeRules: {
    '/': { redirect: { to: '/nl/', statusCode: 301 } },
  },

  nitro: {
    prerender: {
      // "/" is handled by public/index.html, because the i18n module never prerenders it.
      crawlLinks: true,
      failOnError: true,
      ignore: [
        // The i18n module also adds "/nl" next to "/nl/". Both are written to nl/index.html at the
        // same time, which can corrupt the file. Only build the version with the slash.
        /^\/(nl|en|th)$/,
        ...(hideLegalPages ? [/^\/(nl|en|th)\/(privacy|cookies|bedrijfsgegevens|legal-notice)\/?$/] : []),
      ],
      routes: ['/nl/', '/en/', '/th/', '/sitemap.xml', '/robots.txt'],
    },
  },
})
