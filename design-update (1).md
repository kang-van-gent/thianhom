# Thianhom Massage — Design Update v2.0

Implementation directive for Coding Agent | 2026-12-01

## 1. Scope and precedence
Redesign the existing website, not the business or application architecture. Read the existing repository and `spec.md` v1 first. This document overrides visual/layout and image-placement decisions only. Preserve localized content (NL primary, EN secondary), URLs, SEO metadata, approved service data, legal requirements, phone flow and existing working features. Keep the planned 22 logical pages (44 localized URLs only if all approved); do not publish unapproved services. No new booking backend, account, payments or paid dependencies. Do not assume a new domain has been purchased.

## 2. Creative direction
**Authentic Thai warmth, modern Belgian editorial design.** Premium casual, not luxury spa, not medical clinic. Make the visual design feel like a thoughtful local independent business. The real shop has deep navy walls, natural timber, warm lamps, red/gold Thai textiles and personal decorative details. Let photographs carry that identity; keep UI quiet and modern. Avoid generic beige spa stock aesthetics, gold-gradient UI, excessive pill cards, repeated identical grids, dark full-page treatments, decorative Thai patterns across every section and generic AI landing-page designs.

### Tokens
```css
:root {
  --navy: #142B49;
  --navy-soft: #294766;
  --ivory: #F7F5EF;
  --paper: #FFFFFF;
  --sand: #DED5C6;
  --sage: #718577;
  --ink: #242B33;
  --muted: #59636D;
  --line: #DDD9D0;
  --radius-image: 16px;
  --radius-button: 8px;
  --content-max: 1240px;
  --section-space: clamp(48px, 7vw, 104px);
}
```
Use ivory/white for most surfaces, navy for headers/primary CTA and selected full-width sections; warm colors come from imagery. Keep Manrope + Inter from spec, with expressive heading hierarchy (H1 clamp(36px,5vw,68px), H2 clamp(28px,3.5vw,48px), body 16–18px, line-height 1.6). Use restrained tracking, sentence case, short paragraphs, large whitespace. Desktop 12-column grid, 24px gutter; mobile 16–20px gutter. Avoid artificial drop shadows, glassmorphism, decorative badges and unnecessary iconography. Test WCAG AA, including muted text and all button states.

## 3. Image asset handoff
The supplied `images/` folder contains eight AI-retouched previews and eight original photographs, converted to WebP. The previews have altered some props, product labels, signage, window views and decorative details. They are NOT unmodified documentary photos. Use previews for staging/design review; for production use originals unless the owner verifies the edits accurately represent the current premises and approves each image. Never use fabricated product labels as factual evidence. Do not invent staff or treatment photos. Keep originals as the default production mapping; switch per asset only after approval. Confirm rights to all images before release.

| ID / filename stem | Subject | Placement | Crop / focal point |
|---|---|---|---|
| 01-thai-room | Navy room, orange chair | About story / gallery | 4:5, center chair and bed |
| 02-window-treatment | Massage beds, towel swans | Home hero / experience | 4:5 or 3:2 crop, center-lower swans; preserve context |
| 03-thai-interior | Screens and Thai textiles | About / gallery | 4:5, center screen |
| 04-brand-lounge | Lounge and illuminated logo | Home intro / About | 4:5, center logo and seating; verify logo |
| 05-treatment-space | Beds, curtains, blue sofa | Home gallery / service experience | 4:5 or 3:2, center-right |
| 06-storefront | Brick facade | Contact / location | 4:5 or 4:3, preserve both windows; prefer original for directions |
| 07-waiting-area | Two chairs, warm decor | About / arrival experience | 4:5, center chairs |
| 08-massage-tools | Oils and wooden tools | Experience / editorial detail | 4:5 preview or original landscape; avoid invented product claims |

Each stem has `-original.webp` and `-preview.webp`. Integrate through a typed asset manifest, not scattered hardcoded URLs. Map ID, source, width, height, alt.nl, alt.en, focalPoint, ownerApproved. Use original source by default. Example alt NL: `Massageruimte bij Thianhom met opgevouwen handdoeken`; EN: `Massage room at Thianhom with folded towels`. Alt must describe the actual selected image; decorative repeated images use empty alt. No text baked into image. The portrait previews are 4:5-like; never stretch them to 16:9 or assume a true landscape source exists. Use split hero, or obtain an approved landscape photo for wide banners.

## 4. Global layout and conversion
Desktop header: wordmark left, concise nav center, NL/EN and navy phone CTA right. Keep header height about 76–88px, simple border, sticky if existing UX supports it. Mobile: wordmark, menu, language access; fixed bottom call bar with safe-area inset and sufficient page bottom padding. All call links `tel:+32465029690`; display +32 465 02 96 90. NL `Bel voor een afspraak`, EN `Call to book`. Secondary CTA text link or outlined button. No fake booking modal, form or auto-dial. Keep number in footer and contact. Mobile call bar must not overlap consent dialog or content. Confirm actual inbound calls from Belgian networks before launch.

## 5. Homepage redesign (11 existing sections)
1. **Hero:** ivory split layout, copy left 45%, image right 55%. Eyebrow `THAI MASSAGE · BRUGGE`, existing localized H1, 2–3 lines of description, prominent call button with phone icon, secondary explore link. Use 02-window-treatment as approved source (fallback original); image height ~540–620px desktop with object-fit cover, 4:5 ratio on mobile. No text overlay on busy textiles. Mobile headline + CTA first, image next.
2. **Trust strip:** simple inline address / personal contact / phone appointments. No invented stars, certifications or years.
3. **Welcome:** editorial split using 04-brand-lounge, navy heading, short existing copy. Reverse alignment relative to hero. Use small warm ivory background block rather than card.
4. **Body concerns:** six image-led links (3 columns desktop, 2 mobile if legible). Use appropriate licensed lifestyle photos of neck/shoulder, back, tired feet, stress, fatigue, stiffness; supplied interior images do not depict symptoms. Use consistent 4:3 thumbnails, title and concise text, arrow link. If photos unavailable use simple accessible text links in production, not unrelated salon photos.
5. **Featured massages:** show 3–4 approved service cards with real or appropriately licensed illustrative treatment photos, title, short description and link. No fictitious prices. Differentiate visually from concern grid (larger images, editorial row or horizontal cards). Link to all massages.
6. **Lifestyle/local story:** 08-massage-tools detail alongside existing Brugge copy; use actual licensed local lifestyle photography when available. Sand/ivory background.
7. **How to book:** three clear steps, choose / call / confirm time; light typography, no heavy card containers. CTA beneath.
8. **Inside Thianhom:** asymmetrical gallery using 01, 03, 05, 07, optionally 02. Desktop mosaic with one tall dominant photo plus smaller images; mobile accessible swipe or stacked grid. Optional keyboard-accessible lightbox with escape/focus return. No autoplay.
9. **Reviews:** only verified permitted reviews; remove section completely if unavailable. Never fill with invented quotes or ratings.
10. **Location:** original 06-storefront, address, approved opening hours, phone, directions link. Optional click-to-load map; no map JS on initial load.
11. **Final call:** full-width navy band, ivory headline and white call button; concise copy; optionally a small approved photo at desktop. Footer follows.

## 6. Other page templates
Keep section counts and content from spec; adapt existing components rather than creating duplicate routes.
| Template | Sections | Visual direction |
|---|---:|---|
| All Massages | 6 | Short editorial hero, image-led approved service directory, easy comparison, clear call |
| Massage detail | 9 | Large technique photo and text split; pressure/duration only when verified; benefits phrased as possible relaxation; preparation, safety, related concerns, FAQ and CTA per spec |
| Body Concerns | 6 | Lifestyle-led hub with six meaningful thumbnails, links to concern pages and appropriate approved services |
| Concern detail | 8 | Lifestyle hero, readable educational content, non-diagnostic language, safety note, related approved massages, call |
| About | 6 | Strong real-shop story, 04 lounge, 01/03 Thai details, 05/07 space and gallery; actual staff photos only with consent |
| Prices | 5 | Clear EUR tables and duration hierarchy, no invented amounts; call for confirmed details when unavailable |
| Contact | 6 | Original storefront, address, phone, confirmed hours, directions, practical FAQ and call |
| Legal | 1 each | Calm reading layout, no decorative photography required |

Do not claim massage cures pain, disease or injury. Maintain original safety language and owner approval requirements. Use existing NL/EN translations; localize any newly added UI labels.

## 7. Components and responsive implementation
Reuse SiteHeader, MobileCallBar, Hero, EditorialSplit, ServiceCard, ConcernCard, Gallery, CallCTA, LocationPanel, PriceTable, FAQ, SiteFooter and existing locale components. Add variants `HeroSplit`, `GalleryMosaic`, `EditorialImage` only if useful. Keep shared tokens and data source. Do not hardcode per-page phone numbers. Keep semantic H1 (one per page), H2 sequence, accessible landmarks, visible focus, skip link, native links and reduced-motion support. Breakpoints 320/375/768/1024/1440px. At narrow widths use one column whenever two columns reduce readability. Never rely on hover for navigation. Use subtle 150–220ms transitions; no parallax or scroll hijack.

## 8. Performance and SEO
Generate responsive WebP/AVIF variants (480/768/1024/1440 widths only up to source resolution), intrinsic dimensions and sizes/srcset. Eager load only main LCP image with appropriate priority; lazy load below-fold images. Avoid fetching both preview and original or hidden mobile/desktop duplicates. Aim 150–300KB hero where practical, 60–150KB cards, no visible compression artifacts. Preserve localized URLs, canonical/hreflang, sitemap, structured business data, metadata and internal links. Keep approved published routes only. No production placeholder images or unverified local claims. Preserve consent-aware `click_call`/directions analytics if already present. Do not add tracking without approval. Target LCP <=2.5s, INP <=200ms, CLS <=0.1 when field data available; report lab results separately.

## 9. Execution checklist
- Inspect existing repository, screenshots and components; identify files to change and preserve current functionality.
- Add asset manifest and optimize images; stage AI previews separately from approved production imagery.
- Update shared tokens, header, footer, responsive CTA, image components; then rebuild home sections.
- Apply the design to every existing route/template, not only homepage; preserve content and locale parity.
- Run existing lint/typecheck/build/tests. Test phone URI, locale switch, menu, gallery, responsive layout, no overflow, keyboard and contrast. Check broken links and image paths.
- Capture desktop 1440px and mobile 375px screenshots of home and representative service, concern, about, prices and contact pages.
- Return implementation summary, changed files, test results, screenshot paths, missing asset list and owner-confirmation blockers. Do not claim visual or production approval automatically.

## 10. Definition of done
A visually cohesive image-led website that feels like Thianhom, not a generic luxury spa template. The phone CTA is visible immediately and usable everywhere. All existing routes, copy, translations and SEO work. Photos are consistently cropped, performant and truthful. Owner approval remains required for retouched photos, actual service list, prices, hours, reviews, legal details, domain choice and real incoming call verification. Do not silently publish unverified information.
