# Thianhom Massage

Website for Thianhom Massage in Bruges. It is available in Dutch (default), English and Thai, and bookings are made by phone. Built with Nuxt 4, Tailwind CSS 4, GSAP and Lucide. The design follows [design-update (1).md](<design-update (1).md>).

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public
npm run images     # rebuild photo sizes after adding or changing a photo
npx nuxt typecheck # also reports missing translations
```

## Preview and live mode

Copy `.env.example` to `.env`, or set these variables on your host before running `npm run generate`.

| Variable | What it does |
|---|---|
| `NUXT_PUBLIC_SITE_STAGE` | `preview` (default) shows all candidate services and legal drafts, and marks every page `noindex`. `live` shows only approved content. |
| `NUXT_PUBLIC_SITE_URL` | The final domain. Adds canonical, hreflang and sitemap URLs. |
| `NUXT_GOOGLE_PLACES_API_KEY` | Server only. Turns on the Google reviews (home page section and `/reviews`). |
| `NUXT_GOOGLE_PLACE_ID` | Optional. The salon's Google Place ID. Without it, the salon is looked up by name and address. |

## Google reviews

`server/api/google-reviews.get.ts` asks the Google Places API (New) for the salon's rating and reviews. The page loads them in the browser through that route, so the key stays on the server and visitors don't connect to Google. Notes:

- Google returns **at most 5 reviews**, chosen by Google. Showing every review needs the Google Business Profile API instead.
- Reviews are not stored or built into the pages, because Google's terms forbid storing them. Vercel's CDN keeps each language's answer for 12 hours (`CACHE_HOURS`), so there are about 6 paid API calls a day.
- Reviewer photos are left out on purpose: loading them would send visitors' IP addresses to Google.
- The route needs a server, so it works with `nuxt build` on Vercel, not with a static `nuxt generate` site.

## Before going live

1. **Facts:** add opening hours and company details to `app/data/business.ts`. Anything set to `null` is replaced by a "call us" text or left out.
2. **Services:** in `app/data/services.ts`, add confirmed prices. Set both `approved` and `published` to `true` for each service the salon offers.
3. **Legal pages:** have the text in `app/content/*.ts` reviewed, then set `legalPagesApproved` to `true`.
4. **Text:** ask native Dutch (Belgian), English and Thai speakers to proofread `app/content/`.
5. **Photos:** approve the salon photos one by one (see below), or add the originals.
6. **Phone:** call the number from several phones and Belgian mobile networks.

## Where things are

| Path | Contents |
|---|---|
| `app/content/` | All text, one file per language. `nl.ts` sets the structure for the others. |
| `app/data/` | Business details, services, body concerns, image sizes and credits |
| `app/composables/usePageMotion.ts` | Scroll effects (all use `scrub: true`), added in templates with `data-motion="…"` |
| `app/components/HeroVideo.vue` | Full-width hero videos, with still pictures as a fallback |
| `app/components/SectionBackground.vue` | Photo behind a section, darkened where the text sits |
| `app/components/PageCurtain.vue` | Page transition |
| `app/data/salon.ts` | Salon photos: files, alt text, focus point and stand-in |
| `app/data/salon-approval.ts` | Which retouched photos the owner has approved |
| `scripts/salon-images.mjs` | Crops and sizes for the salon photos |
| `app/assets/css/main.css` | Colours, fonts and text sizes |

Motion is switched off for visitors who ask their device for reduced motion.

## Photos

**Salon photos** are in `app/assets/images` and are AI-retouched. The preview shows them. The live site doesn't use a retouched photo until it's approved. Until then it uses an original if there is one, or a licensed stock photo, or hides the picture. Live builds also delete the files of unapproved photos.

- **To approve a photo:** check with the owner that it shows the salon as it really is, then set it to `true` in `app/data/salon-approval.ts`.
- **To use an original:** add its WebP files to `public/images`, list their sizes in `app/data/media.json` and run `npm run images`. Then set `original` to that name for each picture that uses it in `app/data/salon.ts`. Don't put originals in `public/images/salon`.
- **Keep the crops for 08 and 03.** They leave out made-up product labels and garbled lettering.

**Stock photos** come from Wikimedia Commons. To add one, put its WebP files in `public/images`, list it in `app/data/media.json` and run `npm run images`, which makes the smaller AVIF files. Their authors and licences are in `app/data/credits.json` and shown on the image credits page. Keep that page online while CC BY or CC BY-SA photos are in use. `couple-park` is a still from Mixkit clip 4764 (Stock Video Free License).

## Hero videos

The clips are in `public/video`, each with a smaller `-sm` version for phones.

- `salon` is a slow pan across salon photo 02. Like the photos, it goes live only after photo 02 is approved. Until then the live site shows `art` instead, and live builds delete the `salon` files.
- `touch` and `candle` are Mixkit clips 52170 and 41731 (Stock Video Free License). Don't add clips marked "Restricted License", because they don't allow commercial use.
- `art` was made from a CC0 photo of a Ramakien mural.

If you change a clip, update its still picture too, and check that the hero text is still readable on top of it (`.hero-shade` in `main.css`).
