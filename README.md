# Thianhom Massage

Website for Thianhom Massage in Bruges. It is available in Dutch (default), English and Thai, and bookings are made by phone. Built with Nuxt 4, Tailwind CSS 4, GSAP, Lenis and Lucide. See [spec.md](spec.md) for the full brief.

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public
npx nuxt typecheck # also reports missing translations
```

## Preview and live mode

Copy `.env.example` to `.env`, or set these variables on your host before running `npm run generate`.

| Variable | What it does |
|---|---|
| `NUXT_PUBLIC_SITE_STAGE` | `preview` (default) shows all candidate services and legal drafts, and marks every page `noindex`. `live` shows only approved content. |
| `NUXT_PUBLIC_SITE_URL` | The final domain. Adds canonical, hreflang and sitemap URLs. |

## Before going live

1. **Facts:** add opening hours and company details to `app/data/business.ts`. Anything set to `null` is replaced by a "call us" text or left out.
2. **Services:** in `app/data/services.ts`, add confirmed prices. Set both `approved` and `published` to `true` for each service the salon offers.
3. **Legal pages:** have the text in `app/content/*.ts` reviewed, then set `legalPagesApproved` to `true`.
4. **Text:** ask native Dutch (Belgian), English and Thai speakers to proofread `app/content/`.
5. **Photos:** replace the stock photos with real salon photos, with permission from anyone shown.
6. **Phone:** call the number from several phones and Belgian mobile networks.

## Where things are

| Path | Contents |
|---|---|
| `app/content/` | All text, one file per language. `nl.ts` sets the structure for the others. |
| `app/data/` | Business details, services, body concerns, image sizes and credits |
| `app/composables/usePageMotion.ts` | Scroll effects, added in templates with `data-motion="…"` |
| `app/components/PageCurtain.vue` | Page transition |
| `app/components/HeroVideo.vue` | Hero clips, with still pictures as a fallback |
| `app/assets/css/main.css` | Colours, fonts and text sizes |

Motion is switched off for visitors who ask their device for reduced motion.

## Images and video

- **Photos:** most come from Wikimedia Commons. Their authors and licences are in `app/data/credits.json` and shown on the image credits page. Keep that page online while CC BY or CC BY-SA photos are in use.
- **Mixkit:** only clips with the **Stock Video Free License** are used (52170, 52147, 52167, 41731 and 4764). Some stills come from these clips. Don't add clips marked "Restricted License", because they don't allow commercial use.
- **Mural clip:** `art.mp4` was made from a CC0 photo of a Ramakien mural.
