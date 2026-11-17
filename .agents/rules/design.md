---
trigger: always_on
---

# BAZZARO Design Contract

Source of truth for tokens is `src/styles/global.css`. If this file and that file disagree, `global.css` wins and this file is the bug.
Read [DESIGN.md](file:///c:/Users/ks209/Documents/kawaki%20clients/bazzaro/DESIGN.md) for art direction. Do not invent anything not listed here.

## 1. Type: two families, nothing else
- **Cormorant Garamond** (`font-serif`): h1 to h3, product names, collection titles, pull quotes. Never below 18px.
- **Manrope** (`font-sans`, the body default): everything else. Labels, buttons, nav, forms, prices, body.
- **No third family.** No `font-mono`, no Bodoni, no Montserrat, no system mono. Numbers that must align (price, OTP, order id, countdown) use `font-sans tabular-nums`.
- `font-serif` is the only serif utility. `font-display`, `font-editorial`, `font-editorial-serif`, `serif-display`, `font-serif-display` are retired aliases.
- Type floor is **11px** (`text-micro`, defined in `global.css`). `text-[8.5px]`, `[9px]`, `[10px]` etc. are banned. Micro caps are Manrope 600, 11 to 12px, tracking 0.16 to 0.2em.

## 2. Color: tokens only
Use Tailwind token classes (`bg-ink`, `text-muted`, `border-line`) or `var(--token)`. No hex literals in components, pages or data (swatch `hex:` data in `lookbook.astro` is the only exception).

| Role | Token | Value |
| --- | --- | --- |
| page ground | `canvas` | `#F4EBDD` |
| card / drawer / input ground | `surface` | `#FFFDF8` |
| text, dark ground | `ink` | `#2B211B` |
| text on dark | `ivory` | `#FFF9EF` |
| secondary text | `muted` | `#75685D` |
| hairlines | `line` | `#DCCDBB` |
| quiet fills, tags | `sand` | `#D8C4AA` |
| primary CTA, links, focus | `brand-cocoa` | `#806044` |
| brand field, hover accent | `brand-caramel` | `#A9855F` |
| jewellery highlight, rating stars | `champagne` | `#C7AA7A` |
| the one accent (sale, urgent) | `coral` / `coral-deep` | `#D97D55` / `#B95F40` |
| sustainability only | `olive-deep` | `#58643C` |
| success / error | `success` / `error` | `#48624A` / `#9C3F36` |

- Body text on light grounds: `text-ink` or `text-ink/75` or `text-muted`. Never lighter than `text-muted`.
- Coral as text must be `coral-deep` (contrast). Coral is a fill or a hairline.
- Retired: peach, sage, citrus families, default Tailwind palette (`emerald-*`, `red-*`, `amber-*`, `green-*`), any `!important` color utility.

## 3. Shape and surface
- One radius: `rounded-brand` (2px). `rounded-full` only for true circles (dots, avatars, equal width and height icon buttons). Text pills, badges, inputs, cards, buttons are `rounded-brand`.
- Hairline borders (`border-line`) separate things. No decorative shadows. One shadow allowed: drawers and dropdown menus, `shadow-lg`.
- No glassmorphism. `backdrop-blur` only on `Header.tsx`, `CartDrawer.tsx`, `SearchOverlay.tsx`.
- Image scrims are gradients of `ink` (`from-ink/60`), never black.
- No `animate-ping`, `animate-pulse`, bounce, shimmer. Motion is GSAP `expo.out` and respects `prefers-reduced-motion`.

## 4. Ornament and copy
- No `✦`, no `Sparkles` icon, no emoji, no decorative stars.
- Banned words in any visible string or SEO field: effortless(ly), seamless(ly), elevate(s/d), timeless, whisper, unleash, curated for you, journey, redefine, tapestry. Say the physical fact instead (weight, size, finish, closure).
- `bespoke` only on the corporate gifting page and where it describes a real custom order.
- Em dash `—` is banned in visible copy. Use a full stop, comma or colon.
- Jewellery metal is **Surgical 316L Stainless Steel**. The word `gold` appears only as `gold-tone`. Never "gold hoops", "solid gold", "PVD gold", "18K", "vermeil".
- No invented social proof: no generated reviews, no invented reviewer names, no rating numbers, no "Verified" badges, no customer counts unless the owner supplies the real number.

## 5. Components
- Cover default, hover, active, focus-visible, disabled. 44px minimum touch target on mobile.
- Motion: GSAP and Lenis, `expo.out`, static fallback under reduced motion.
- Imagery: real client packshots only. `aspect-[4/5]` cards, `aspect-[3/4]` portraits.
- Out of scope, never edit: `app/` (dead Next prototype), `backend/`, `dist/`, `.next/`.
