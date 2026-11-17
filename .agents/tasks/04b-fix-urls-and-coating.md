# Task 04b: Restore guide URLs, remove unsupported coating wording

Task 04 passed its audit but broke two rules of the brief.

## 1. Restore the renamed guide slugs (SEO, live site)
Task 04 brief: "Do not change product names, prices, slugs, SKUs, image paths." `lib/data/guides.ts` slugs were renamed:
- `stainless-steel-pvd-care` was changed to `stainless-steel-care`
- `bespoke-gifting-etiquette` was changed to `corporate-gifting-etiquette`

`bazzaro.in` is live and there are no redirects, so the old `/guide/...` URLs now 404 and any indexed or linked copies are lost. Revert both slugs to the original values. Update every internal reference you changed to match (links, sitemap-driven routes, `guideImages`-style maps, JSON-LD urls). Keep the new, cleaned titles and body copy; only the slug reverts. `node scripts/brand-audit.mjs` now ignores `slug:` lines, so this will not fail the audit.
Check: `git diff 0598ce7 HEAD -- lib/data/guides.ts | grep slug` shows no slug changes, and `dist/guide/stainless-steel-pvd-care/index.html` and `dist/guide/bespoke-gifting-etiquette/index.html` exist after build.

## 2. Remove process claims you cannot support
Task 04 asked to remove PVD claims unless the product records state the coating. "PVD" was replaced with "Vacuum Molecular Finish", "vacuum-bonded finish", "vacuum molecular coating", "Clean Vacuum ... Process". That is still an unverified manufacturing claim, plus "molecular" is filler. Fix every occurrence (titles, descriptions, timeline entries in `AboutPageView`, guides, FAQ, JSON-LD):
- Titles: "Vacuum Molecular Finish" becomes "Gold-Tone Finish". "Clean Vacuum PVD Process" becomes "Finish Care" or the nearest plain label.
- Body copy: describe only what is observable and already stated elsewhere: gold-tone colour, 316L steel body, waterproof, anti-tarnish, care steps. Do not name a deposition process.
- Also fix `sculpted golden medallion` (in the feed and its source) to `sculpted gold-tone medallion`.
- Do not touch the 316L statements, the "2.5 µm" figure's markup (see owner list), or `lost-wax casting`, which is a casting claim already in the brand story.

## Owner questions (list in report, do not decide)
- What is the real gold-tone finishing process (PVD / ion plating / electroplating) and thickness? A "2.5 µm" coating figure appears in the sustainability/why-bazzaro stat blocks. Until confirmed, only the colour claim is safe.
- "hypoallergenic titanium post" appears in one earring SEO description, while the rest of the catalogue says 316L. Confirm which is true.

## Done when
`node scripts/brand-audit.mjs` shows only `fake-social-proof` and the `reviews.ts` structure check failing. Build exit 0, 88 pages, both guide URLs present in `dist/`. Report which commit you made, and do not say "all passing" without running the audit.
