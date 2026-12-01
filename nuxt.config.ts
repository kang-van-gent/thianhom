import tailwindcss from '@tailwindcss/vite'
import { business } from './app/data/business'

// Unapproved legal pages return 404 on the live site, so the build must skip them too.
const hideLegalPages = process.env.NUXT_PUBLIC_SITE_STAGE === 'live' && !business.legalPagesApproved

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
      siteUrl: '',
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
        { name: 'theme-color', content: '#142B49' },
      ],
      // Hides animated elements before hydration. Skipped for reduced motion, and
      // always lifted after 3.5s so content can never stay hidden if a script fails.
      script: [{
        innerHTML: `(function(d){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion-pending');setTimeout(function(){d.classList.remove('motion-pending')},3500)})(document.documentElement)`,
        tagPosition: 'head',
      }],
    },
  },

  nitro: {
    prerender: {
      // "/" is handled by public/index.html, because the i18n module never prerenders it.
      crawlLinks: true,
      failOnError: true,
      ignore: hideLegalPages ? [/^\/(nl|en|th)\/(privacy|cookies|bedrijfsgegevens|legal-notice)\/?$/] : [],
      routes: ['/nl/', '/en/', '/th/', '/sitemap.xml', '/robots.txt'],
    },
  },
})
