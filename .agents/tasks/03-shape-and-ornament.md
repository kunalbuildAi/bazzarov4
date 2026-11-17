# Task 03: Shape, surface and ornament

Decision: the brand is flat, square-cornered and hairline-ruled (the 2px `rounded-brand` card family in DESIGN.md). Soft pills, glass, drop shadows and sparkle glyphs are generic generated-UI tells and contradict that.

## Do
1. **Radius.**
   - `rounded-md|lg|xl|2xl|3xl` become `rounded-brand`. Directional variants (`rounded-t-2xl`, `rounded-b-xl`) become `rounded-none` (the audit bans the `md|lg|xl|2xl|3xl` suffixes on directional classes too). Bottom sheets and drawers use `rounded-t-[2px]` if they need a radius at all.
   - `rounded-full` stays only on true circles: dots, avatars, icon-only buttons with equal width and height (`h-9 w-9`, `size-10`, the hero `.hero-round` controls, slider dots, progress dots). Text pills, badges, tags, CTA buttons, filter chips, inputs, quantity steppers become `rounded-brand`.
   - `rounded`, `rounded-sm`, `rounded-xs`, `rounded-[2px]` normalise to `rounded-brand`.
2. **Shadows.** Remove `shadow-xs|sm|md|xl|2xl` everywhere. Where the shadow separated a card from its ground, add `border border-line` if there is no border already. Allowed: one `shadow-lg` on `CartDrawer`, `SearchOverlay` panel and dropdown menus.
3. **Glass.** Remove every `backdrop-blur*` outside `Header.tsx`, `CartDrawer.tsx`, `SearchOverlay.tsx`. Where a translucent chip sat over an image (e.g. `bg-ink/75 backdrop-blur-md`), keep the translucency, drop the blur, bump opacity to at least `/80` so text still passes contrast.
4. **Scrims.** Image overlay gradients (`bg-gradient-to-t from-black/...`) stay for legibility but must use `from-ink/60 via-ink/20 to-transparent` instead of black.
5. **Pulse and ping.** Remove `animate-pulse`, `animate-ping`, `animate-bounce` (5 uses, including the live-dot in `HeroSlider.tsx:148`). A static `size-1.5 rounded-full bg-coral` dot is fine. Do not touch GSAP animations.
6. **Ornament.**
   - Delete every `✦` glyph (`AtelierHero` marquee separators, `CurrentObsessions`, `HomeCatalogGrid`, `JewelleryShowcase`, `JewelleryEditorial`). In the marquee, replace separators with a 1px x 14px `bg-champagne` rule: `<span aria-hidden className="mx-4 inline-block h-3.5 w-px bg-champagne" />`.
   - Delete every lucide `Sparkles` import and usage (`AtelierHero`, `OrderConfirmation`, `ContactForm`, `HomeCatalogGrid`, `JewelleryShowcase`). If the icon sat beside a label, remove the icon and the gap; if it was the only content of a control, swap to `ArrowRight` or `Check` as appropriate.
   - Delete `★` / `☆` text glyph ratings. Star ratings, if any remain after Task 05, use the lucide `Star` icon filled with `champagne`.
   - No emoji anywhere in rendered strings.

## Done when
`off-radius`, `shadow`, `glass`, `pulse-ping`, `ornament` PASS. Build and lint clean. Hero (`AtelierHero.tsx`) layout and GSAP pour untouched apart from the glyph/icon removals.

## Addendum (carried over from Task 02 review)
These are not machine-checked by `brand-audit.mjs`; verify with grep and list them in your report.
7. **Dead color classes that never rendered.** These reference colors that do not exist, so they currently produce no CSS. Replace each with the intended token:
   - `brand-sand` (5 uses, `AtelierHero.tsx:330,589` and others) becomes `sand`.
   - `border-line-hover` (2 uses, `CheckoutPageView.tsx:350,430`) becomes `border-brand-caramel` for the hover state.
   - `champagne-light` (`components/ui/button.tsx:28`, plus 1 more) becomes `champagne` (use `/30` or `/20` opacity for the pale wash).
8. **Finish the token cleanup from Task 02.** In `src/styles/global.css`, delete every token and `@theme` entry for the retired families: `peach*`, `sage*`, `citrus*`, `--color-accent-*`, `--color-red`. Each has zero uses in `components/ src/ lib/` (confirm with grep first).
9. **Migrate `cream` to `canvas`.** `cream` is used 22 times (`text-cream`, `bg-cream`, `border-cream/20`, `offset-cream`). Replace with `canvas` and delete `--color-cream` and `--color-cream-dark`. If `--color-ink-soft` has one remaining use, change it to `muted` and delete the token. Check `riviera*` (1 reference) and remove it.
10. After this, the only tokens left in `:root`/`@theme` are those in the table in `.agents/rules/design.md` section 2 plus the structural ones (`--font-*`, `--text-micro`, `--radius-brand`, easing, durations, `--color-primary*`, `--color-background`, `--color-text`, `--color-border`).
