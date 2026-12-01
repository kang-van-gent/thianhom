# Thianhom Massage Brugge — Website Specification

Version 1.0 | 2026-12-01 | Implementation brief for coding agent

## 1. Objective and verified business data
Build an image-led, premium but approachable local massage brand website. Primary conversion: a telephone call to request an appointment. Secondary conversions: understanding massage options, viewing prices and directions. No online booking, payment, account or backend is required for MVP.

| Field | Value / status |
|---|---|
| Brand | Thianhom Massage |
| Address | Maalse Steenweg 34, 8310 Brugge, Belgium |
| Phone display | +32 465 02 96 90 |
| Local display | 0465 02 96 90 |
| Telephone URI | `tel:+32465029690` |
| Hours | OWNER_CONFIRM_REQUIRED; public listings conflict |
| Prices / durations | OWNER_CONFIRM_REQUIRED |
| Reviews | Third-party directory reports 4.9/5, 61 reviews; not verified directly with Google; do not publish until verified |
| Languages | Dutch (Belgian usage) primary; English secondary; confirm staff phone languages |
| Business registration / legal identity | OWNER_CONFIRM_REQUIRED |

Research sources, checked 2026-12-01:
- https://www.fresha.com/lvp/thianhom-massage-maalse-steenweg-brugge-r63QV3 — address, directory service categories, hours (Mon–Fri 10–20, Sat 10–18, Sun closed); explicitly unaffiliated listing.
- https://wellnessindebuurt.be/massagesalon/brugge/thianhom-massage — address, phone, review snapshot; lists Saturday closed.
- https://spa.center.ivof.com/thianhom-massage/ — phone and address; lists different hours.
- https://mapcarta.com/N9827255377 — location context, different opening hours.

Do not copy directory marketing text. Do not infer qualifications, years of experience, services, parking, amenities, prices or hours from competitors. The following copy is original proposed brand copy, not verified factual claims about techniques actually offered. Publish only after owner review. Because telephone is the sole booking channel, test real incoming calls from Belgian mobile networks and a new customer device before launch; a working `tel:` link alone does not prove routing works.

## 2. Audience and positioning
- Local residents: recurring tension, daily wellness, straightforward appointments.
- Desk workers: neck, shoulder and back tension.
- Visitors: tired legs and feet after walking around Brugge.
- Active adults: general muscular fatigue and relaxation.
- Brand promise: a welcoming place to take time for yourself; avoid promises to cure or treat medical conditions.
- Core journey: Search → relevant concern or massage page → understand experience → call → staff confirm appointment.

## 3. Information architecture
22 logical pages (44 localized URLs if all are approved). Six core pages, seven candidate service pages, six concern pages, three legal pages. Counts exclude shared header/footer and cookie controls. Candidate services remain unpublished until confirmed. Use `/nl/` and `/en/`; root redirects to `/nl/` with explicit language switch, no forced geo redirect.

| Page | Dutch slug | English slug | Sections |
|---|---|---|---:|
| Home | /nl/ | /en/ | 11 |
| Massages | /nl/massages/ | /en/massages/ | 6 |
| Concerns | /nl/klachten/ | /en/body-concerns/ | 6 |
| About | /nl/over-ons/ | /en/about/ | 6 |
| Prices | /nl/prijzen/ | /en/prices/ | 5 |
| Contact | /nl/contact/ | /en/contact/ | 6 |
| Thai massage | /nl/massages/thaise-massage/ | /en/massages/thai-massage/ | 9 |
| Oil massage | /nl/massages/oliemassage/ | /en/massages/oil-massage/ | 9 |
| Relaxation | /nl/massages/ontspanningsmassage/ | /en/massages/relaxation-massage/ | 9 |
| Deep tissue | /nl/massages/deep-tissue-massage/ | /en/massages/deep-tissue-massage/ | 9 |
| Foot massage | /nl/massages/voetmassage/ | /en/massages/foot-massage/ | 9 |
| Back neck shoulders | /nl/massages/rug-nek-schoudermassage/ | /en/massages/back-neck-shoulder-massage/ | 9 |
| Sports massage | /nl/massages/sportmassage/ | /en/massages/sports-massage/ | 9 |
| Neck shoulders | /nl/klachten/nek-schouders/ | /en/body-concerns/neck-shoulder-tension/ | 8 |
| Back | /nl/klachten/rug/ | /en/body-concerns/back-tension/ | 8 |
| Legs feet | /nl/klachten/benen-voeten/ | /en/body-concerns/tired-legs-feet/ | 8 |
| Stress | /nl/klachten/stress/ | /en/body-concerns/stress-relaxation/ | 8 |
| Muscle fatigue | /nl/klachten/spiervermoeidheid/ | /en/body-concerns/muscle-fatigue/ | 8 |
| General stiffness | /nl/klachten/stijfheid/ | /en/body-concerns/general-stiffness/ | 8 |
| Privacy | /nl/privacy/ | /en/privacy/ | 1 |
| Cookies | /nl/cookies/ | /en/cookies/ | 1 |
| Legal | /nl/bedrijfsgegevens/ | /en/legal-notice/ | 1 |

Directory categories include relaxation, deep tissue, foot and sports massage, but are not an owner-confirmed menu. Thai, oil and targeted back/neck/shoulder massage are editorial candidates. Other directory categories (e.g. prenatal, hot stone, couples) are out of MVP pending confirmation. Hide links to unpublished pages, never generate indexable placeholder pages.

## 4. Design system
- Positioning: Premium Casual, authentic Thai wellness; avoid luxury hotel aesthetics and stereotypical decor.
- Colors: deep navy #142B49; soft navy #294766; warm ivory #F7F5EF; natural sand #DED5C6; muted sage #718577; charcoal #242B33. Use white on navy for buttons; verify WCAG AA contrast for all text.
- Typography: Manrope headings, Inter body; locally hosted fonts if licensed; system fallback. Desktop H1 56–64px, mobile 34–40px; body 16–18px; line-height 1.6.
- Grid: max width 1240px, 12 desktop columns, mobile single column; gutters 24px desktop/16px mobile; section padding 80–112px desktop/48–64px mobile.
- Corners 12–20px; little or no shadow. No gold gradients, excessive animation or autoplay. Use restrained transitions and reduced-motion support.
- Image-led editorial layout: alternating image/text, asymmetrical crops, full-bleed hero, wide gallery. Target 50–65% visual area on marketing pages without sacrificing legibility. Use navy as anchor, not as an overwhelming dark background.
- Hero layout desktop: split 45% copy / 55% photo or full-bleed with accessible text panel. Mobile: headline and call CTA visible before long image blocks.

## 5. Shared layout and conversion
Header: wordmark, Massages, Body concerns, Prices, About, Contact, NL/EN switch, primary call button. Mobile hamburger and bottom sticky call bar with safe-area padding. Do not obscure footer, dialogs or content. Phone displayed in selectable plain text in footer/contact; click opens native dialer, not a simulated booking confirmation.

Primary CTA NL: **Bel voor een afspraak**; EN: **Call to book**. Secondary NL: Bekijk massages / Bekijk route; EN: Explore massages / Get directions. Secondary links never compete visually with call CTA. Repeat call CTA after educational sections, hero, service details and footer. Use one primary button per viewport when practical.

Footer: brand summary, navigation, confirmed business address/phone/hours, legal links, language switch. No unverified social links. Directions link: `https://www.google.com/maps/search/?api=1&query=Thianhom%20Massage%20Maalse%20Steenweg%2034%208310%20Brugge` (verify destination). No auto-dial or fake scarcity. Appointment only confirmed by staff.

## 6. Home — 11 sections
Each section includes proposed NL / EN customer-facing copy and implementation intent.

| # | Section / layout | Dutch copy | English copy |
|---|---|---|---|
| 1 | Hero, genuine treatment image, phone CTA | Een moment voor jezelf, in Brugge. / Laat de drukte even achter je. Ontdek een massage die past bij jouw behoefte aan rust, ontspanning en comfort. | A moment for yourself, in Bruges. / Step away from the rush and discover a massage that suits your need for rest, relaxation and comfort. |
| 2 | Trust strip, address and call | In Brugge · Persoonlijk contact · Bel voor een afspraak | In Bruges · Personal contact · Call to book |
| 3 | Intro, salon photo split | Welkom bij Thianhom Massage. / Neem even de tijd om te vertragen en te ontspannen. We helpen je graag een massage te kiezen die bij je past. | Welcome to Thianhom Massage. / Take a little time to slow down and relax. We are happy to help you choose a massage that suits you. |
| 4 | Concern grid, six images | Waar voel je spanning? / Ontdek welke massage bij jouw behoefte kan passen. | Where do you feel tension? / Explore which massage may suit your needs. |
| 5 | Featured massages, 3–4 verified cards | Vind jouw massage. / Van rustige ontspanning tot gerichte aandacht voor gespannen spieren. | Find your massage. / From gentle relaxation to focused attention on tense muscles. |
| 6 | Lifestyle photo + local story | Even ontsnappen aan de dagelijkse drukte. / Na een werkdag of een wandeling door Brugge: maak tijd voor jezelf. | A break from everyday life. / After a day at work or a walk through Bruges, make time for yourself. |
| 7 | Experience, 3 steps | Zo maak je een afspraak. / Kies een massage, bel ons en spreek een tijdstip af. | How to book. / Choose a massage, give us a call and arrange a time. |
| 8 | Real salon gallery, 4–6 photos | Neem een kijkje bij Thianhom. | Take a look inside Thianhom. |
| 9 | Verified reviews, optional | Ervaringen van onze klanten. | What our guests say. |
| 10 | Location + exterior image + directions | Je vindt ons aan de Maalse Steenweg 34, 8310 Brugge. | Find us at Maalse Steenweg 34, 8310 Bruges. |
| 11 | Navy final CTA | Klaar voor een moment van rust? Bel ons voor een afspraak. | Ready for a moment of calm? Call us to arrange an appointment. |

Hide review section entirely if permission/data unavailable; never create invented testimonials. Gallery uses actual salon images only.

## 7. All Massages — 6 sections
1. Hero: NL `Ontdek onze massages` / EN `Explore our massages`. Intro: NL `Kies wat bij je past, of bel ons voor advies.` / EN `Choose what suits you, or call us for guidance.`
2. Need-based links: NL `Ontspanning`, `Spanning in nek en rug`, `Vermoeide benen` / EN `Relaxation`, `Neck and back tension`, `Tired legs`. These navigate/filter confirmed service cards; no medical questionnaire.
3. Service gallery: actual approved photo, name, summary, duration and price only if confirmed, detail link. No default fabricated amount.
4. Comparison: pressure, oil/clothed, focus, what to expect; owner confirms actual technique and intensity.
5. Guidance: NL `Twijfel je welke massage bij je past?` / EN `Not sure which massage to choose?` with call CTA.
6. Booking CTA and short safety note.

## 8. Service detail template — 9 sections per approved service
1. Breadcrumb + hero: H1, unique photo, subtitle, call CTA.
2. What is it? 80–120 words based on editorial seed and approved technique.
3. Who might enjoy it? 3–4 lifestyle contexts, not diagnoses.
4. Body focus and potential benefits: use cautious language about temporary relaxation/comfort.
5. What to expect: preparation, clothing/oil, pressure communication and session flow confirmed by owner.
6. Duration and price table: from data, hide if unconfirmed; show call for details.
7. Safety and suitability: communicate injuries/health concerns; avoid affected areas when advised.
8. FAQ (3–4 service-specific questions) and related concern/service links.
9. Final phone CTA with number and address.

### Editorial seed content by service (NL / EN)

#### Traditional Thai massage — proposed
NL title: `Thaise massage in Brugge`.
NL: `Een traditionele Thaise massage combineert doorgaans druktechnieken met rustige, begeleide rekbewegingen. Ze kan prettig zijn als je je stijf voelt of behoefte hebt aan een moment van ontspanning. De druk hoort aan te sluiten bij jouw comfort.`
EN: `Traditional Thai massage in Bruges. Traditional Thai massage typically combines pressure techniques with gentle assisted stretching. It may suit you when you feel stiff or want time to relax. Pressure should suit your comfort.`
Focus: general stiffness, back/shoulder tension. Typical experience: clothed, no oil, stretching (confirm actual method). FAQ: Is stretching involved? Can pressure be adjusted? What should I wear?

#### Oil massage — proposed
NL: `Oliemassage in Brugge. Bij een oliemassage worden vloeiende bewegingen gebruikt om het lichaam te helpen ontspannen. Dit kan een fijne keuze zijn na een drukke dag, wanneer je liever een rustige massage hebt.`
EN: `Oil massage in Bruges. Oil massage uses flowing movements to encourage relaxation. It can be a pleasant choice after a busy day, especially if you prefer a calmer session.`
Focus: stress, general tension. Typical experience: oil and appropriate draping, confirm products and allergy policy. FAQ: Which oil is used? Can I request lighter pressure? What if I have sensitive skin?

#### Relaxation massage — proposed
NL: `Ontspanningsmassage in Brugge. Een rustige massage biedt ruimte om te vertragen en de dagelijkse drukte even los te laten. Kies deze vorm wanneer ontspanning en comfort vooropstaan.`
EN: `Relaxation massage in Bruges. A gentle massage offers time to slow down and step away from daily demands. Choose it when relaxation and comfort are your priority.`
Focus: stress, general muscular tension. FAQ: Is it gentle? Is it suitable for a first visit? Can I indicate sensitive areas?

#### Deep tissue massage — proposed
NL: `Deep tissue massage in Brugge. Deze massagevorm richt zich doorgaans met langzame, stevige technieken op gespannen spieren. Bespreek vooraf welke zones gevoelig zijn en hoeveel druk aangenaam voelt.`
EN: `Deep tissue massage in Bruges. This style typically uses slower, firmer techniques to focus on tense muscles. Discuss sensitive areas and comfortable pressure before the session.`
Focus: muscle fatigue, neck/back tension. Not appropriate for everyone; pain is not a goal. FAQ: How firm is the pressure? Should it hurt? Can I choose a gentler massage?

#### Foot massage — proposed
NL: `Voetmassage in Brugge. Na lang staan of wandelen kunnen je voeten vermoeid aanvoelen. Een voetmassage biedt aandacht voor deze zone en een moment van rust.`
EN: `Foot massage in Bruges. After standing or walking for a long time, your feet may feel tired. A foot massage offers focused attention and a moment of rest.`
Focus: tired feet, walking visitors. No claims about reflex points curing organs. FAQ: Can I book after a day of walking? Are lower legs included? What if my feet are sensitive?

#### Back, neck and shoulder massage — proposed
NL: `Rug-, nek- en schoudermassage in Brugge. Lang zitten en een drukke werkdag kunnen samengaan met gespannen spieren. Een gerichte massage geeft aandacht aan zones die gespannen aanvoelen, met respect voor jouw comfort.`
EN: `Back, neck and shoulder massage in Bruges. Long periods of sitting and busy workdays may leave muscles feeling tense. A focused massage gives attention to these areas while respecting your comfort.`
Focus: desk workers, upper back/shoulder tension. No forceful neck manipulation. FAQ: Can I focus on shoulders? Can I request gentle pressure? What if I have an injury?

#### Sports massage — proposed
NL: `Sportmassage in Brugge. Na lichamelijke inspanning kan een massage een prettig rustmoment zijn. De aandacht ligt op spieren die vermoeid of gespannen aanvoelen. Bij een blessure is medisch advies belangrijk.`
EN: `Sports massage in Bruges. After physical activity, massage can be a welcome moment of rest. The focus is on muscles that feel tired or tense. Seek medical advice for an injury.`
Focus: general post-activity muscular fatigue, not acute injury treatment. FAQ: Can I book after exercise? Is it suitable with an injury? Can pressure be adjusted?

### FAQ answer rules
Use approved technique/price information for factual answers. Shared safe answers: pressure preferences should be communicated; discomfort is not required; contact the salon for actual clothing/oil and duration; acute or unexplained symptoms require medical assessment first. Do not imply all therapists have clinical credentials. Unique copy for each page; avoid mechanically duplicating all text.

## 9. Body Concerns hub — 6 sections
1. Hero: NL `Waar voel je spanning?` / EN `Where do you feel tension?` with human lifestyle photography.
2. Six concern image cards, plain language, links to detail pages; optional accessible body-region selector, not a diagnostic tool.
3. Common everyday contexts: desk work, walking, activity, busy days.
4. How to choose massage: desired pressure, focus area and comfort, no symptom diagnosis.
5. Safety notice and professional medical advice where appropriate.
6. Call CTA: NL `We helpen je graag kiezen. Bel ons.` / EN `We are happy to help you choose. Give us a call.`

## 10. Concern detail — 8 sections each
1. Hero with unique H1 and relevant lifestyle image.
2. Everyday context (not medical diagnosis).
3. How the tension may feel (general examples, not diagnostic criteria).
4. How massage may support short-term comfort and relaxation; avoid cure claims.
5. Related confirmed massages, 1–3 cards.
6. Practical self-care: rest, gentle movement if comfortable, avoid painful activity; no prescribed medical regimen.
7. Safety + FAQ, tailored to concern.
8. Call CTA and crosslinks.

| Concern | NL copy | EN copy | Candidate related services (only show approved) |
|---|---|---|---|
| Neck and shoulders | `Spanning in nek en schouders? Na lang zitten kunnen deze zones vermoeid aanvoelen. Een rustige, gerichte massage kan een moment van verlichting en ontspanning bieden.` | `Neck and shoulder tension? After sitting for long periods, these areas can feel tired. A gentle, focused massage may offer temporary comfort and relaxation.` | Back/neck/shoulder, relaxation, Thai |
| Back tension | `Een gespannen rug na een lange dag? Ontdek massagevormen met aandacht voor ontspanning en comfort.` | `A tense back after a long day? Explore massage styles focused on relaxation and comfort.` | Back/neck/shoulder, relaxation, deep tissue if appropriate |
| Tired legs and feet | `Veel gewandeld in Brugge? Gun je vermoeide voeten en benen een rustig moment.` | `Been walking around Bruges? Give your tired feet and legs a moment of rest.` | Foot, relaxation, oil |
| Stress | `Een hoofd vol gedachten? Neem tijd om te vertragen, rustig te ademen en te ontspannen.` | `A busy mind? Take time to slow down, breathe calmly and relax.` | Relaxation, oil |
| Muscle fatigue | `Vermoeide spieren na een actieve dag? Een massage kan een aangenaam rustmoment bieden.` | `Tired muscles after an active day? Massage may offer a welcome moment of rest.` | Sports, relaxation, deep tissue if appropriate |
| General stiffness | `Voelt je lichaam wat stijf aan? Ontdek een massage die rekening houdt met jouw bewegingscomfort.` | `Feeling a little stiff? Explore a massage that respects your movement and comfort.` | Thai, oil, relaxation |

Safety copy NL: `Massage is bedoeld voor welzijn en ontspanning en vervangt geen medische zorg. Bij nieuwe, ernstige, aanhoudende of onverklaarde klachten, letsel of gevoelloosheid: vraag eerst medisch advies.` EN: `Massage is intended for wellbeing and relaxation and does not replace medical care. Seek medical advice first for new, severe, persistent or unexplained symptoms, injury or numbness.` For acute neurological symptoms, severe sudden pain, suspected clot or chest pain seek urgent medical care, not massage. Pregnancy, recent surgery, blood-thinning medicines and relevant medical conditions may require clinician advice; confirm salon suitability. Do not publish disease-targeted SEO pages or guarantee results.

## 11. About — 6 sections
1. Hero real salon/team: `Welkom bij Thianhom Massage` / `Welcome to Thianhom Massage`.
2. Brand story: `Een plek in Brugge om even stil te staan bij jezelf.` / `A place in Bruges to take a little time for yourself.` Owner supplies founding story, background and experience; no fabricated biographies.
3. Philosophy: attention, comfort, clear communication. `Jouw comfort staat centraal.` / `Your comfort comes first.` Owner approves operational promise.
4. Team: real names, portraits, verified training if consented; hide if unavailable.
5. Studio experience: real gallery; verified hygiene/amenity facts only.
6. Call CTA.

## 12. Prices — 5 sections
1. Hero `Massages en prijzen` / `Massages and prices`.
2. Price list by approved service, duration, EUR total consumer price. Use `Intl.NumberFormat` with nl-BE/en-BE, no invented price or tax statement.
3. Choosing duration: call for guidance; actual session options confirmed by owner.
4. Booking/payment/cancellation FAQs: publish only approved policies. No assumption of payment methods or cancellation fees.
5. Phone CTA. Until menu approved, keep this route unpublished or use transparent call-for-price copy and no indexation; do not advertise placeholder prices.

## 13. Contact — 6 sections
1. Hero and large call button: `Maak telefonisch een afspraak` / `Arrange your appointment by phone`.
2. Phone, address and verified hours (otherwise `Bel voor onze openingstijden` / `Call for our opening hours`).
3. Map/directions: static licensed image or click-to-load map; external directions link. Verify pin and storefront photo.
4. Visit information: parking, accessibility, arrival guidance only after owner confirmation.
5. Booking FAQ: How to book? Call us. Is appointment confirmed online? No; staff confirms by phone. Walk-ins? Confirm with salon. Languages? Owner confirms.
6. Final call CTA.

## 14. Legal pages — 1 document section each
Privacy: actual controller/contact, processing purposes and legal bases, recipients, retention, rights, complaints, transfers where relevant. Cookies: actual inventory, purpose, expiry, vendor, choices. Legal notice: registered identity, address, enterprise/VAT details where applicable, contact. Owner/legal reviewer must approve before public launch. No invented registration numbers or blanket legal compliance claims. Do not load nonessential analytics/maps until valid consent when required. Equal accept/reject choices, withdrawal control; no banner if no consent-requiring features and legally appropriate. Avoid collecting health details through the website.

## 15. Photography and assets
Use real original photos wherever the text implies the actual shop, actual staff or actual treatment. Stock images only for generic lifestyle/educational content and licensed; never reuse competitor photos or Google Maps photos without permission. Obtain consent from depicted people. Preserve professional draping, respectful positioning and realistic massage technique. No suggestive imagery or artificial luxury props.

| Asset group | Target count | Ratio | Notes |
|---|---:|---|---|
| Hero | 3 | 16:9 / mobile crop 4:5 | therapist interaction, bright studio, welcoming entrance |
| Service images | 14 | 4:3, 3:2 | two per approved service, technique and detail |
| Concern images | 6 | 4:3 | everyday tension contexts, desk/walking/activity |
| Salon gallery | 8 | mixed 4:3 / 3:2 | actual exterior, reception, room, linens and details |
| Team portraits | 2–4 | 4:5 | genuine staff with consent |
| Lifestyle | 4 | 16:9 | walking in Brugge, desk work, relaxed moments |

Target 37–39 assets if all services approved; reuse thoughtfully. Source RAW/high-resolution; responsive AVIF/WebP with JPEG fallback as needed. Hero 1920px desktop, 900px mobile; cards 640–960px; provide srcset/sizes, intrinsic dimensions, meaningful localized alt, decorative alt empty. LCP image eager/high priority; below fold lazy. Prefer real image placeholders only in staging, never publish a fake salon image.

## 16. SEO and discoverability
- SSR/SSG crawlable HTML, unique H1/title/description, canonical per locale, reciprocal hreflang nl-BE/en and x-default, XML sitemap only for published pages, robots.txt, redirect old URLs once domain known.
- Keywords: `massage Brugge`, `Thaise massage Brugge` (if verified), `ontspanningsmassage Brugge`, `voetmassage Brugge`, `massage Bruges`, `Thai massage Bruges`. Natural placement, no keyword stuffing or unsupported medical claims.
- Home title NL `Massage in Brugge | Thianhom Massage`; EN `Massage in Bruges | Thianhom Massage`.
- Home description NL `Ontdek Thianhom Massage aan de Maalse Steenweg 34 in Brugge. Bekijk onze massages en bel voor een afspraak.` EN `Discover Thianhom Massage at Maalse Steenweg 34 in Bruges. Explore our massages and call to arrange an appointment.`
- Service title `{service} in Brugge | Thianhom Massage` and English equivalent; concern title `Massage bij {everyday tension} in Brugge | Thianhom` where natural, no guarantees.
- OpenGraph locale/title/description/real photo; breadcrumbs. LocalBusiness schema with name/address/telephone/url/image; add openingHoursSpecification, geo, sameAs and offers only when verified. Do not add self-serving review stars or invented aggregate ratings. No guarantee of rich results.
- Google Business Profile: owner confirms phone, pin, categories, opening hours, website URL and menu; consistent NAP across directories; update conflicting listings; never create fake reviews.
- Crosslink service ↔ concern, hub ↔ child, every conversion page ↔ contact/prices. Each language uses its corresponding localized route.

## 17. Implementation architecture
Recommended (not mandatory): Nuxt + TypeScript, static generation or SSR, Nuxt i18n, Tailwind or CSS design tokens. No need for database or admin dashboard in MVP. Use typed localized content files or existing CMS if the owner needs frequent edits. Do not introduce paid services without approval.

```ts
type Locale = 'nl' | 'en'
type Localized = Record<Locale, string>
type Service = {
  id: string; slug: Localized; name: Localized; summary: Localized;
  approved: boolean; published: boolean; imageIds: string[];
  pressure?: Localized; preparation?: Localized;
  prices: { durationMinutes: number; amountEUR: number }[];
  concernIds: string[];
}
type Concern = { id: string; slug: Localized; title: Localized;
  summary: Localized; safety: Localized; imageId: string; serviceIds: string[] }
```
Business config single source of truth for phone/address/hours/legal info. `published` requires `approved`, translated copy and licensed images. Filter unpublished references and sitemap entries. No placeholder data in production.

Suggested folders: `pages/`, `components/`, `content/nl/`, `content/en/`, `data/business.ts`, `data/services.ts`, `public/images/`, `assets/css/tokens.css`, `tests/`. Components: SiteHeader, MobileCallBar, Hero, ServiceCard, ConcernCard, EditorialSplit, Gallery, PriceTable, FAQ, LocationPanel, CallCTA, SiteFooter, Breadcrumbs, LanguageSwitch, ConsentSettings. Keep locale switching on equivalent content; fall back to localized hub if translation unavailable.

## 18. Analytics, performance and accessibility
Measure `click_call` (placement, locale, route, service ID), `click_directions`, `view_service`, `view_concern`, `view_prices`. No phone recordings, health details, free-text symptom collection, or user identifiers. Click counts are intent signals, not confirmed calls or appointments; staff may separately tally actual bookings without sensitive data. Use consent-aware analytics if deployed; no tracking required for MVP. Never delay native phone navigation for analytics.

Targets at 75th percentile when field data available: LCP <=2.5s, INP <=200ms, CLS <=0.1. Prelaunch mobile lab test, image budgets, no third-party map JS on first paint, font optimization, keyboard navigation, skip link, visible focus, accessible menus and contrast, semantic landmarks, minimum 44px practical tap targets. Respect reduced motion. Validate at 320/375/768/1024/1440px and iOS/Android/desktop. No horizontal overflow.

## 19. Delivery sequence and acceptance criteria
Phase 1: confirm business facts, approved menu, hours and price, capture real photos, verify phone routing. Phase 2: implement core templates and localized content; publish approved pages only. Phase 3: service and concern detail pages, SEO, performance and accessibility testing. Phase 4: owner signoff, domain/DNS/HTTPS, Search Console and Business Profile link update.

Acceptance checklist:
- Every primary CTA uses exact verified telephone URI and visible number; physical call test succeeds on independent devices/networks.
- No booking widget, account, online payment or chat CTA competes with telephone.
- Correct locale for copy, titles, metadata, navigation and links; no placeholder/lorem text.
- Approved services/prices/hours only; no invented reviews, qualifications, medical promises or competitor photographs.
- Mobile sticky CTA accessible and unobtrusive; keyboard and screen-reader smoke test passes.
- Published routes return 200, missing routes 404, canonicals/hreflang/sitemap validate, no staging indexation.
- Owner confirms legal pages, privacy/cookie setup, actual images and business information before launch.
- Launch monitoring checks phone clicks versus actual booking reports; no claim that click = booking.

## 20. Owner confirmation checklist (launch blockers)
- Official legal identity and contact, business registration/VAT status where applicable.
- Exact opening hours including holidays, phone routing and call languages.
- Exact list of services, techniques, durations, prices, cancellation/payment policy, walk-ins.
- Actual photo assets, permission, staff names/qualifications if public, brand logo.
- Review source and permission, map pin, access/parking facts, domain and existing URL redirects.
- Dutch copy proofread by native Belgian Dutch speaker, English review, legal/safety review.

Implementation decision: 22 logical pages is a proposed full architecture, not a requirement to publish unverified services. Launch smaller if necessary, keep content-driven templates extensible. All editorial and design choices in this document are proposals unless explicitly identified as sourced business facts.
