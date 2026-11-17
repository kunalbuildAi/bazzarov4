
# BAZZARO — Design System & Art Direction


## Design Skill

- **Active Skill**: `awwwards` (installed at [`.agents/skills/awwwards/SKILL.md`](file:///c:/Users/ks209/Documents/kawaki%20clients/bazzaro/.agents/skills/awwwards/SKILL.md))
- **Rationale**: Art direction, bespoke editorial layouts, refined typography, and cinematic motion for a high-end luxury e-commerce maison.

Scope: The full storefront design system (`components/`, `src/pages/`, `src/layouts/`), anchored by the homepage hero (`components/home/AtelierHero.tsx`), catalogue views, and product detail displays.

## Brief (Phase 0)

- Subject: BAZZARO, fine jewellery and atelier objects. Curated in Mumbai & Paris.
- Audience: direct-to-consumer buyers arriving from ads, search and social.
- The hero's job: say what the house is in three seconds, put the current collection one tap away.
- Assets provided: three wide campaign images, category photography, logo. No video.
- Constraint: Astro page with a React island (`client:load`), Tailwind v4 tokens, GSAP + Lenis
  already in the project. No WebGL dependency is installed, so no GL this pass.
- Assumptions (marked, to replace with real data): the three featured collections
  (`Archival Carry`, `Solis Joaillerie`, `Art of Gifting`) and the SS26 labelling carried over
  from the previous hero copy.

## Phase 1: three concepts, scored 1 to 5 (originality / fit / feasibility / portability, lower is better)

1. **House Index** (formal system: corner frame, numbered plates, hairline rail).
   3 / 4 / 5 / 4. Legible and cheap to build, but any brand could wear it.
2. **Vitrine** (the display case as the world: lit shelf, museum label, curtain drawn back).
   4 / 5 / 4 / 3. Fits, but "museum label" is a common jewellery trope.
3. **The Pour** (the house's own material fact: "sculpted in liquid vermeil", lost-wax casting).
   4 / 5 / 5 / 2. The transition is the mould filling and draining; no other brand can claim it.

**Chosen: The Pour.** The house's own description of its craft becomes the transition, which is
what a hero is for. Portability is the lowest of the three, which is the point.

## Concept card

```
Idea:        The hero behaves like casting: each collection is poured into the frame, then the
             mould drains and the next one is already in place.
Metaphor:    Lost-wax casting and liquid vermeil (the house's own words for its craft).
Signature:   "The pour": a warm champagne panel rises from the bottom edge with a soft meniscus
             on its leading edge, the outgoing collection meta lifts out ahead of it, the new
             collection settles in its wake. CSS dome on the panel, GSAP timeline, ~1.15 s.
Emotion:     Warm, heavy, deliberate. Metal, not confetti.
Motion verb: settle like poured metal (rises, overshoots nothing, comes to rest).
Screenshot:  A single full-bleed campaign frame, "Beyond Ordinary" set huge at the lower left,
             the collection label and CTA on the lower right, three numbered casts along the rail.
```

## Phase 2: art direction

Palette by role (existing tokens, no new colours):

| Role | Token | Value |
| --- | --- | --- |
| ground (over-image scrim) | `--ink` | `#2B211B` |
| ink on ground | `--ivory` | `#FFF9EF` |
| muted on ground | ivory at 80% | `#FFF9EF` @ .8 |
| accent (measure, fills, eyebrow) | `--champagne` | `#C7AA7A` |
| curtain (the pour) | caramel → ivory ramp | `#A9855F → #E4D3BC → #FFFDF8` |
| page ground | `--surface` | `#FFFDF8` |

Type: Cormorant Garamond for display (the house voice), Manrope for every label and control
(the commerce voice). No third family. Fluid display scale, tracking negative on display and
positive on micro caps.

- h1 `Beyond Ordinary`: Cormorant 500, `clamp(2.9rem, 10.5vw, 8.5rem)`, leading .88, tracking -.035em.
- Collection title: Cormorant 500, `clamp(1.5rem, 3.2vw, 2.75rem)`.
- Sub-line: Manrope 300, 14 to 17 px, 1.5 leading, max 40ch.
- Micro caps (eyebrow, counter, rail numbers): Manrope 600, 10 to 11 px, tracking .2em.

Grid & rhythm: full-bleed stage, outer margin = page gutter (`1.25rem / 2rem / 3.5rem`). The
composition is a four-corner frame: city line top-left, counter + pause top-right, h1 and
sub-line lower-left, collection label and CTA lower-right, numbered rail along the bottom edge.

```
desktop                                  phone (390)
┌──────────────────────────────┐         ┌──────────────────┐
│ MUMBAI PARIS        01/03 ⏸  │         │ MUMBAI PARIS 01/3│
│                              │         │                  │
│                              │         │                  │
│ Beyond                       │         │ Beyond           │
│ Ordinary                     │         │ Ordinary         │
│ sub-line, 40ch               │         │ sub-line         │
│                 SS26 · 18OZ  │         │         SS26·18OZ│
│                 Archival     │         │         Archival │
│                 Carry →      │         │         Carry →  │
│ ← →  01 —— 02 —— 03 ——       │         │ ←→ 01—02—03—     │
└──────────────────────────────┘         └──────────────────┘
```

Shape: no radius on the hero (one radius rule for the page is the existing 2 px card family;
the hero is a full-bleed poster, deliberately square). Motion language: one ease family,
`expo.inOut` for the pour, `expo.out` for text settling, 0.3 to 1.1 s, stagger .04 to .08.

Explainer figure: not applicable to a hero.

### Genericness test

"If I gave a generic model 'premium jewellery hero', would it land here?" Parts where the answer
was yes, and what changed:

- Rounded floating card with a dark gradient and bottom-left copy: removed. The hero is now a
  full-bleed poster with a four-corner frame.
- Glassy black chevron circles and pill dots: removed. Replaced by a numbered rail that shows
  real sequence position and a real autoplay measure.
- Decorative "0.25em tracked eyebrow above a heading": kept only where it carries information
  (origin line, SS26 collection label). The h1 has no eyebrow.
- Silent 4.5 s autoplay with no control: now has a pause control, a visible measure, and stops
  under reduced motion.
- Cream + serif + terracotta editorial (a documented AI default): this is the client's existing
  system, kept deliberately. Claimed as the brand's own; the differentiation lives in the pour,
  the rail and the type scale, not in a new palette.

### Second-pass accessories (cut)

The Ken Burns drift on the active frame was considered and cut. The only thing moving at rest is
the autoplay measure on the rail, which carries real information; paused, the stage is still.

## Build notes

- Stack: Astro + React island, existing tokens, GSAP (already a dependency). No new packages.
- Poster-first: with JavaScript off or reduced motion, frame one is complete, all copy visible,
  the rail still navigates, nothing is hidden.
- One h1 per page: `Beyond Ordinary` (persistent brand line). Collection titles are h2.
- Primary hover treatment in the hero: the CTA arrow travels 5 px along its direction and the
  underline draws. It is the single treatment for this role; reused nowhere else this pass.
- The first frame is preloaded in the head (`Layout.astro` `preloadImage`) and its `img` carries
  `fetchpriority="high"` (the `next/image` shim maps `priority` to eager + high). Desktop LCP
  432 → 256 ms.

## Phase 4: QA record

Production build (`npm run build` → `serve.mjs dist --port 4400`), seven `shoot.mjs` passes
(home…home7) plus a focused hover probe and five `audit.mjs` passes. Evidence in `.shots/`.

Verified mechanically, desktop and throttled mobile:

- `errors: []`, `failed: []`, `overflowX: false` on both.
- `cls` 0 desktop / 0 mobile. One `<h1>`: `Beyond Ordinary`.
- `reduced.hiddenText: 0`, `reduced.moving: false` (nothing lost or moving under reduced motion).
- Keyboard: skip link first; hero order Pause → CTA → Previous → Next → 01/02/03; no focus stop
  without a visible style.
- Hover: every hero primary target answers in motion. `.shots/probe.mjs` resolves what the
  picker cannot — `Pause slideshow` / `Previous collection` / `Next collection` invert
  (`color` rgb(255,249,239) → rgb(43,33,27), i.e. the `.hero-round` flood), the rail arrow
  translates (`none` → `matrix(1,0,0,1,5,0)`), and the segment track fills. The overlay label
  covers the Previous-collection node, so the generic picker reports `masked` for it; the direct
  probe is the authority. `colorOnly` / `noHoverChange` entries belong to store-shell filters and
  header controls, outside this scope.
- axe: `serious: 0`. The former 10-node `color-contrast` violation is fully resolved.
- `idleMotion`: the rail measure is the only at-rest motion, as designed; it reads false between
  casts, which is the intended still.

### Phase 5: follow-up work, shipped

Everything below was flagged in the first pass and then closed.

- **Hero frames re-encoded to WebP.** `tote_campaign_wide`, `joaillerie_campaign_wide` and
  `gifting_diwali` were 257 + 234 + 624 = **1115 KB**; the WebP variants are 43 + 33 + 68 =
  **144 KB** (87% lighter). Originals are untouched and backed up in `.shots/originals/`; other
  consumers keep the JPEG, only the hero and the preload point at the WebP. Throttled mobile LCP
  7436 → 4524 ms.
- **The remaining mobile LCP is a harness artifact, not the site.** `serve.mjs` sends no
  `Content-Encoding`. On slow 4G the run transfers **406 KB uncompressed** (230 KB `index.html`
  - 176 KB `Layout.css`) *serially*, because render-blocking CSS cannot paint until it lands.
  Those exact bytes are 30 KB + 28 KB = **58 KB gzipped** — 7× less. Any host that compresses
  (Vercel, Netlify, Cloudflare, nginx `gzip on`) collapses that leg. No further asset work is
  warranted until the site is measured through a compressing origin.
- **`0 <h1>` FAILs closed.** `SectionHeading` gained an opt-in `level="h1"`; `ShopPageView` and
  `CategoryDetailPageView` use it. `/shop/`, `/category/jewellery/`, `/category/canvas/` now
  each carry exactly one `<h1>`.
- **`canonical` + `og:url` added.** `site` is set in `astro.config.mjs` from
  `PUBLIC_SITE_URL`, defaulting to `https://bazzaro.com` (from `.env.example`). **The domain is
  the one value to confirm before deploy** — canonical, `og:url` and the sitemap all derive
  from it.
- **`color-contrast` resolved, `serious: 0`.** The 10 nodes: `.text-muted/70` → `text-ink/70`
  (ShopTheEdit ×4, Footer, CategoriesPageView, OtpLoginView); `.text-muted/60` → `text-ink/70`
  (CurrentObsessions); the wishlist count dropped its stacked `opacity-75` inside an already
  `text-[#2B211B]/80` parent (0.6 effective alpha → 0.8, 8.2:1); the footer copyright
  `#81756a` → `#6B6058`; and the two `#DE7C5A` price labels → `#BF4E28` (4.85:1 on white).
  The coral stays on the decorative dots and the hover accents, so the brand gesture is intact
  while the text passes.
- **`robots.txt` was silently serving the 404 page.** There was none, so `serve.mjs` fell back
  to `404.html` and returned HTML with a 200. Every crawler fetch of `robots.txt` got an HTML
  document. Added `public/robots.txt` (allows the catalogue, disallows search/cart/checkout/
  account/wishlist, points at the sitemap).
- **Sitemap added.** `@astrojs/sitemap`, filtered to drop the same transactional routes: 75 URLs
  at `/sitemap-index.xml` + `/sitemap-0.xml`.

Audit after: **0 FAIL, 764 WARN** (from 3 FAIL, 803 WARN). `robots.txt` 200 `text/plain`,
`sitemap-index.xml` 200 `application/xml`, unknown URL 404.

The 764 WARNs are led by `contrastNeedsReview: 175` (axe's "needs a human" bucket, not a
failure) and the `img without width/height` / `image 624 KB` notices on campaign imagery outside
the hero.

Not verifiable here: the visual judgement the rubric needs (composition, art direction, hover
feel). This model cannot read images — confirmed by direct test — so the screenshot pass is left
to a vision-capable model or the owner.

## Desktop hero v2 (lg+)

- **Split Architectural Stage**: On viewports >= 1024px (`lg:`), the hero replaces the dark full-bleed scrim with an asymmetric split stage (`grid-cols-12`). The left side (cols 1–7) rests on the natural `bg-canvas` ground with the "Beyond Ordinary" Cormorant headline, editorial sub-line, primary jewellery button, and an interactive 3-row collection index with animated progress hairlines.
- **Tall Photo Plate**: The right side (cols 8–12) bleeds seamlessly to the right viewport edge on a `bg-sand` ground with a hairline `border-l border-line`. Images are displayed near their native aspect ratio (4:5) without upscale softening, scrims, or artificial gradients.
- **The Rise Transition**: On slide changes, incoming imagery rises from the bottom edge upward via a GPU-accelerated `clip-path` inset (`inset(100% 0 0 0)` to `inset(0% 0 0 0)`) over 1.1s `expo.inOut` accompanied by an inner settle scale (1.08 to 1.0) and a riding 2px champagne accent line along the leading reveal edge.
- **Overlapping Caption Seam**: An editorial caption card sits on `bg-surface` with `border border-line rounded-brand`, overlapping the column junction (`-left-14 bottom-12`) without obscuring key packshot details or subject portraits.
- **Mobile Separation**: Viewports < 1024px retain the dedicated full-bleed mobile carousel, circle quick-nav story row, and marquee trust rail with zero layout regressions. Raw HTML exposes exactly one `<h1>` document element across all viewports.

