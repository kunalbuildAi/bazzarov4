# Task 03b: Fix two gaps left by Task 03

Task 03 reported all-pass but left a visible regression and skipped one brief rule. `scripts/brand-audit.mjs` now checks both (`orphan-color`, `pill`). Run it first to see the exact lines.

## 1. Regression: deleted theme colors still in use (`orphan-color`)
Task 03's token cleanup removed `--color-brand-espresso`, `--color-brand-ivory`, `--color-brand-champagne` (and `--color-brand-canvas`) from `@theme`. About 63 class uses still reference them (`text-brand-espresso` x27, `bg-brand-espresso` x10, `text-brand-ivory` x6, `text-brand-champagne` x1, plus opacity variants), including the hero (`AtelierHero.tsx:316,342`), `TheMoment.tsx:7` and `CategoriesPageView.tsx:57`. Tailwind emits nothing for an undefined color, so that text and those badges currently lose their color. The build does not fail on it.

Fix by migrating the classes, not by re-adding aliases:
- `brand-espresso` becomes `ink`; `brand-ivory` becomes `ivory`; `brand-champagne` becomes `champagne`; `brand-canvas` becomes `canvas`. Keep opacity suffixes (`text-brand-espresso/70` becomes `text-ink/70`). Also `bg-`, `border-`, `from-`, `via-`, `to-`, `ring-`, `fill-` prefixes.
- `brand-caramel` and `brand-cocoa` are real, defined tokens: leave them.
- Then confirm `--color-brand-*` aliases are gone from `global.css` and that `node scripts/brand-audit.mjs` shows `orphan-color` PASS.
- Verify against the built CSS: after `npm run build`, `grep -c "\.bg-ink\b\|\.text-ivory\b" dist/_astro/*.css` is non-zero.

## 2. Skipped rule: `rounded-full` on text pills (`pill`, 82 lines)
Brief Task 03 step 1 said `rounded-full` stays only on true circles. The audit now flags any `rounded-full` on a line that also has `px-`/`py-` padding. Change those to `rounded-brand`: filter chips (`CurrentObsessions.tsx:215,226,237`), badges and chips (`CategoryGrid.tsx:98,101`, `FeaturedCollections.tsx:68`, `HeroSlider.tsx:297`), CTA buttons (`HomeCatalogGrid.tsx:96`, `OrderConfirmation.tsx:28,138`, `ContactForm.tsx:149`), the hero rail badge (`AtelierHero.tsx:342`) and all the rest the audit lists.
- Exception: a genuinely circular control that happens to use padding (icon button `p-2` is not flagged; `px-`/`py-` almost always means text). If you keep one, add it to your "Judgment calls" with the reason.
- Do not touch dots, avatars, slider bullets, the hero `.hero-round` controls or equal-sided icon buttons.

## Done when
`node scripts/brand-audit.mjs` shows PASS on `orphan-color` and `pill` (plus everything that passed before). Build and lint clean. In the report, state the `orphan-color` count before and after, and do not say "all passing" without having run the audit.
