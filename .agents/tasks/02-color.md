# Task 02: Color (tokens only, one accent)

Decision: the ten core tokens + `coral` as the single accent + `olive-deep` for sustainability + `success`/`error`. The peach, sage, citrus families are retired (sage, citrus and coral utilities are unused today; peach is used 20 times). 330 hand-typed hex values bypass the system.

## Do
1. **Hex literals to tokens.** In `components/`, `src/pages/`, `src/layouts/`, `lib/data/`, replace each hex with the nearest token class by role. Tailwind arbitrary values like `text-[#2B211B]/80` become `text-ink/80`; `bg-[#FFF9EF]` becomes `bg-ivory`; in inline styles or SVG use `var(--ink)`. Mapping (apply mechanically):

   | Found | Becomes |
   | --- | --- |
   | `#2B211B`, `#34241B`, `#3D2E24`, `#221A15`, `#0E0D0C`, `#2A1810`, `#3C281D` | `ink` |
   | `#FFF9EF`, `#FDF9F2` | `ivory` |
   | `#FFFDF8`, `#FAF8F5`, `#FAF7F2`, `#FAF6F0`, `#FAF5ED`, `#FAF2E8` | `surface` |
   | `#F4EBDD`, `#F6F1E8`, `#F4EBE0`, `#F4E5CC` | `canvas` |
   | `#DCCDBB`, `#DCCBB8`, `#E5DACD`, `#EADFCF`, `#EAE0CF`, `#E9DCD0`, `#E8DEC8`, `#E3D7C5`, `#ECE4D6`, `#D8C7B5` used as border/divider | `line` |
   | same family used as a fill/panel | `sand` |
   | `#D8C4AA` | `sand` |
   | `#C7AA7A`, `#E8D7B7`, `#F5E4C6` | `champagne` |
   | `#A9855F` | `brand-caramel` |
   | `#806044`, `#8C6D46`, `#93592B`, `#674C35` | `brand-cocoa` |
   | `#5C4A3E` (body text) | `text-ink/75` |
   | `#DE7C5A`, `#D97D55` as a fill or hairline | `coral` |
   | `#DE7C5A`, `#BF4E28` as text | `coral-deep` |
   | `#58643C`, `#A8B77C`, `#CBD5A7`, `#E6E9CF`, `#F3F5EC` | `olive-deep` (text/fill) or `surface` (pale wash). Sustainability page and `SustainabilityTeaser` only |
   | `#48624A` | `success` |

   Exception: `hex:` swatch data in `src/pages/lookbook.astro` stays (it is data shown to the customer, not styling), and the audit ignores lines containing `hex:`. Hex inside `lib/jsonld.ts` or manifest-style data that must stay a literal: keep and list under Judgment calls.
2. **Retired accents.** Replace the 18 `peach`/`sage`/`citrus` class uses: fills become `sand` (neutral panels) or `coral` (the single emphasis), text becomes `coral-deep` or `brand-cocoa`.
3. **Default Tailwind palette (23 uses).** `emerald-*`, `green-*` become `success` (`text-success`, `bg-success/10`, `border-success/30`). `red-*` becomes `error` the same way. `amber-500` star fills become `champagne`; `amber-50/200/800` notices become `sand` / `line` / `ink`. Check `ProductDeliveryEstimate.tsx`, `CartDrawer.tsx`, `CheckoutPageView.tsx`, `ProductStock*`, `RatingRow.tsx`.
4. **Bare `red` token.** `bg-red` in `HeroSlider.tsx:148` is not a defined token. It is part of the pulse dot removed in Task 03; if still present, use `bg-coral`.
5. **`src/styles/global.css` cleanup.**
   - Delete the 28 `!important` utility overrides (`.bg-espresso` through `.surface-coral` block at lines ~149 to 182). The same colors already exist as `@theme` utilities. If a `surface-*` class is referenced in code, keep it but rewrite it with tokens and no `!important`; delete the unreferenced ones.
   - Delete tokens with zero references after step 1 to 3. Allowed survivors: canvas, surface, ink, ivory, muted, line, sand, brand-caramel, brand-cocoa, champagne, coral, coral-deep, olive-deep, success, error. Remove peach, sage, citrus, cocoa-deep/rich/surface/border, marigold-*, riviera-*, terracotta-*, citrus-lime, pastel-sage, deep-olive, sunlit-linen, limestone-sand, `--color-cream*`, `--color-red`, `--color-ink-soft` **only if** `grep` shows zero uses in `components/ src/ lib/`. If used, migrate the usage to the surviving token first (`cream` becomes `canvas`, `ink-soft` becomes `muted`).
   - Fix `--color-primary-hover: #674c35;` to be a defined token value, not an inline hex (use `color-mix(in srgb, var(--brand-cocoa) 85%, var(--ink))`).
6. **Contrast.** After mapping, no body text lighter than `text-muted` on `canvas`/`surface`. Replace any `text-muted/50`, `text-muted/60`, `text-ink/50`, `text-ink/60` used on readable copy with `text-muted` or `text-ink/75`. Placeholders in inputs may keep `placeholder:text-muted/60`.

## Done when
`hex-literal`, `default-palette`, `retired-accent` PASS and the `!important` structure check PASS. Build and lint clean. Spot check the home, a PDP, `/shop/`, `/checkout/` by running `npm run preview` and fetching HTML only (no browser automation, per GEMINI.md).
