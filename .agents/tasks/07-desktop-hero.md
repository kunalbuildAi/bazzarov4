# Task 07: Desktop hero redesign (lg and up only)

Scope: `components/home/AtelierHero.tsx`, `src/layouts/Layout.astro` (preload only), `src/pages/index.astro` (preload props only), one new image under `public/images/`, `DESIGN.md` (append a section). Nothing else.

**Desktop means viewport >= 1024px (Tailwind `lg:`).** Below 1024px the hero must render exactly as it does today (circle quick-nav, full-bleed carousel, trust marquee, tablet included). Do not edit the existing mobile/tablet JSX other than the two changes in "Structure" below.

## Why (art direction, decided: do not re-litigate)
The current hero is a full-bleed carousel under a dark scrim with a big headline at lower left: the default luxury template. Its images are 1024x576 stretched over a 1440 to 1920px stage (1.4 to 1.9x upscale, visibly soft). New desktop hero: a **split stage**. Typography and calls to action sit on the parchment ground, the photograph is a tall plate that bleeds off the right edge and is shown near native size, and a caption card overlaps the seam. The slide change is a **rise**: the next photograph is revealed from the bottom edge upward with a 2px champagne leading edge, then settles. That is "The Pour" from DESIGN.md, reduced to what a clip-path can honestly do.

## Structure
1. Keep the existing hero stage `div` (the one with `role="region" aria-roledescription="carousel"`), the circle quick-nav and the mobile marquee exactly as they are. Add `lg:hidden` to that stage's className. That is the only edit to existing markup, besides adding the new refs in step 4.
2. Add the new desktop stage as a sibling directly after it: `<div className="hidden lg:grid ...">`. It sits above the existing desktop trust grid (`hidden md:block`), which stays unchanged.
3. **One h1 per page.** The existing mobile `<h1>` stays. The desktop headline is `<p role="heading" aria-level={1} ...>`. On desktop the mobile `<h1>` is display:none, so exactly one level-1 heading is exposed at every width. Raw HTML must still contain exactly one `<h1`.
4. State is shared: one `index`, `paused`, `reduced`. Add a second ref array `deskFills` for the desktop progress hairlines. The autoplay timeline in the existing `useEffect` must tween both `segFills[index]` and `deskFills[index]` (reset both arrays to `scaleX: i < index ? 1 : 0` first). Desktop gets its own `deskStageRef`, `deskCaptionRef`, `deskIntroRef`; give the new GSAP blocks their own `useGSAP` with `scope: deskStageRef`. Do not change the mobile animations or `SLIDE_MS`.
5. New constant `DESKTOP_SLIDES` (do not modify `SLIDES`, which mobile uses):

   | # | id | image | alt | eyebrow | title | cta | href |
   |---|----|-------|-----|---------|-------|-----|------|
   | 1 | jewellery | `/images/hero_model_desktop.webp` (new, see Image) | "Close portrait of a woman wearing a gold-tone sculptural earring and a textured ring" | Surgical 316L Stainless Steel | Waterproof Jewellery | Explore earrings | `/category/jewellery/earrings/` |
   | 2 | totes | `/images/tote_campaign_wide.webp` | existing alt from `SLIDES[1]` | 18oz Organic Cotton Canvas | Archival Carryall | Explore canvas totes | `/category/canvas/` |
   | 3 | hoops | `/images/joaillerie_campaign_wide.webp` | existing alt from `SLIDES[0]` | Surgical 316L Stainless Steel | Chunky Hoops | Explore chunky hoops | `/collection/solis-joaillerie/` |

   Each carries its own `objectPosition` (inline style, not a Tailwind arbitrary class). Starting values: 1 `50% 55%`, 2 `46% 40%`, 3 `52% 35%`. Tune so that the earring (1, 3) and the tote plus face (2) are fully inside the plate at 1280x720, 1440x900 and 1920x1080.

## Layout (desktop)
- Section height: `clamp(620px, calc(100svh - <header height>), 860px)`. Measure the real `Header.tsx` height and put it in one constant. The sticky header must never cover the plate.
- Grid: 12 columns, `lg:px-14` page gutter on the left only. The right side has no gutter: the plate bleeds to the viewport edge. Ground is `bg-canvas`, text `text-ink`.
- **Left, cols 1 to 7**, vertical stack, `justify-between`, `py-12 lg:py-14`:
  1. Top: micro label "Independent Atelier · India" (existing string, `micro-label text-muted`).
  2. Middle: headline `font-serif font-medium text-ink`, "Beyond" / "Ordinary" on two lines, `text-[clamp(4.5rem,7.4vw,8.25rem)] leading-[0.9] tracking-[-0.03em]`, using the existing per-line mask reveal (`overflow-hidden` wrapper plus `data-intro-line`). Under it, the existing sub-line "Waterproof 316L surgical stainless steel earrings & archival organic canvas carry." in `font-sans font-light text-[17px] leading-[1.55] text-ink/75 max-w-[40ch]`.
  3. CTA row: primary button `bg-brand-cocoa text-ivory rounded-brand px-8 py-4 font-sans text-[11px] uppercase tracking-[0.2em]` "Shop jewellery" to `/category/jewellery/`, hover `bg-ink`; secondary text link "Shop canvas totes" to `/category/canvas/` using the existing `hero-cta` underline-draw and arrow (change its rule colour to `bg-ink` for the light ground).
  4. Bottom: the **collection index**, three rows separated by `border-t border-line`, each a `<button>`: left `01`/`02`/`03` (`font-sans tabular-nums text-micro tracking-[0.2em]`, current in `text-brand-cocoa font-semibold`, others `text-muted`), then the slide title in `font-serif text-2xl` (current `text-ink`, others `text-ink/55`, hover `text-ink`), and a 1px progress hairline along the row's bottom edge (`deskFills[i]`, fill `bg-brand-cocoa`, track `bg-line`). Header line above the list: "Collections" at left (`micro-label text-muted`) and the `01 / 03` counter plus the pause button at right. Pause button: 36px circle, `border border-line text-ink`, hover `bg-ink text-ivory`.
- **Right plate, cols 8 to 12**, full section height, `relative overflow-hidden bg-sand`. Hairline `border-l border-line`. No radius (poster rule). No scrim, no gradient, no shadow.
- **Caption card**, absolutely positioned on the plate's lower left and pulled 56px **left** over the seam (`-left-14 bottom-12`), `bg-surface border border-line rounded-brand p-7 w-[22rem] z-10`. Contents: eyebrow (`micro-label text-brand-cocoa`), title (`font-serif text-[2rem] leading-[0.98] text-ink`), then the `hero-cta` link with the slide's cta text. Lines use the existing `data-meta-line` mask reveal.
- Reserved 4 to 5 percent of the plate's bottom-right for nothing: no logos, no badges, no extra chips.

## Motion
- Easing family: `expo.inOut` for the rise, `expo.out` for text. Reduced motion: no autoplay, no rise, instant swap, all text visible.
- Rise (on `index` change): stack all desktop images absolutely; the incoming image gets `clip-path: inset(100% 0 0 0)` to `inset(0% 0 0 0)` over 1.1s `expo.inOut` and inner `scale` 1.08 to 1 over 1.4s `expo.out`; a 2px `bg-champagne` line (`aria-hidden`) rides the reveal edge (translateY from 100% to 0 in sync) and fades out at the end. The outgoing image stays underneath until the rise completes, then drops to `opacity-0`. The caption lines lift out (0.25s) before the new ones settle in (0.6s, stagger 0.07).
- First paint: slide 1 is fully visible with no animation required (poster-first). Only the headline mask reveal plays on load, as today.
- Autoplay and pause: same as today (`SLIDE_MS` 5000, pause button, `aria-pressed`). ArrowLeft/ArrowRight keep working on the desktop stage. Keep `aria-live="off"` while autoplaying and `aria-live="polite"` when paused.
- Index rows are clickable; a click goes to that slide and restarts its hairline.

## Image
- Create `public/images/hero_model_desktop.webp` from `public/images/hero_model_2k.jpg` (1792x2400). Use Python PIL (already installed; `python -I` with the script outside the repo, in the scratchpad), no new dependency: crop to 4:5 around the earring and face (starting box x 300 to 1792, y 700 to 2560 clamped to the image; adjust so the earring and ring both survive), resize to **1200x1500**, save WebP quality 80 method 6. Target under 160 KB. Do not modify or delete the original JPG.
- The other two stay as their existing `.webp` files. `sizes="(min-width: 1024px) 42vw"` on all desktop images, `loading="lazy"` on all desktop images (the shim maps no `priority` to lazy, so lazy images inside a `display:none` block do not download on mobile).
- Preload: the current `preloadImage` in `src/pages/index.astro` points at the totes image, which is not even the first mobile frame. Replace it with two preloads with media queries: mobile `(max-width: 1023px)` to `/images/joaillerie_campaign_wide.webp` (the real first mobile frame), desktop `(min-width: 1024px)` to `/images/hero_model_desktop.webp`. This needs `Layout.astro` to accept a list (for example `preloadImages?: { href: string; media: string }[]`) and render one `<link rel="preload" as="image" href media fetchpriority="high">` each. Keep the existing `preloadImage` prop working for other pages.
- The desktop first image must not be lazy-delayed: give only the slide-1 desktop `<img>` `loading="eager"` and `fetchPriority="high"` **and** accept that it also loads (about 100 KB) on mobile; note this trade-off in the report. If a cleaner CSS-only way exists to avoid that, use it.

## Rules (design.md applies in full)
Tokens only (no hex), two fonts, `rounded-brand` (the only `rounded-full` allowed: the 36px pause circle), no shadows, no blur, no gradients over images, no ornaments, no new dependencies. Focus rings on the light ground use `outline-brand-cocoa`: add a `FOCUS_RING_LIGHT` constant next to `FOCUS_RING` and use it throughout the desktop stage. Minimum 44px hit area for the index rows and CTAs. Copy: use only the strings above (all taken from existing copy). Do not add stats, badges, "bestseller", "most loved", or any claim.

## Browser check (authorised for this task only)
GEMINI.md normally forbids browser automation; for this task you may use it to screenshot `npm run preview` at **1024x768, 1280x720, 1440x900, 1920x1080** (desktop) and **390x844, 820x1180** (must look unchanged from before: compare against screenshots you take first from `git stash`-free checkout of the previous commit's build, or by confirming the mobile DOM is byte-identical apart from the `lg:hidden` class). Save to `.shots/hero-v2/`. Check: headline never overlaps the plate; caption card never clips off-screen or covers the earring/face; the sticky header does not cover the plate; no horizontal scroll; the rise runs without layout shift (CLS 0).

## DESIGN.md
Append a short "Desktop hero v2 (lg+)" section: the split-stage concept, the rise transition, plate and caption geometry, and the rule that mobile is separate. Do not rewrite the old hero sections.

## Done when
- `node scripts/brand-audit.mjs` prints "All clean."; `npm run build` exit 0, 88 pages; `grep -o "<h1" dist/index.html | wc -l` is 1.
- Mobile/tablet DOM unchanged apart from `lg:hidden` and the added refs (show the `git diff` hunks for the mobile JSX).
- Report: screenshot paths, the image byte sizes before and after, and the judgment calls. Do not say "all passing" without having run the commands.

## Owner questions (list in report, do not decide)
- Are `hero_model_2k.jpg` (the portrait) and the two 1024x576 campaign frames BAZZARO's own, licensed photography, and do the pieces worn match products you sell? The portrait shows a sculptural hoop and a textured ring, and GEMINI.md requires authentic packshots only. The two wide frames are low resolution and read as generated imagery.
- Can you supply originals at 2400px wide or more? At 1920 wide the 1024px frames are still upscaled about 1.3x inside the plate.
