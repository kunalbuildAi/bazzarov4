# Task 06: Leftovers from Task 05

Task 05 removed the generated reviews and the schema. Three references survived that the old audit regex missed. `scripts/brand-audit.mjs` now flags them (`fake-social-proof`). Run it first to see exact lines.

1. **`components/home/HomeCatalogGrid.tsx:38`**: `p.rating >= 4.9 ||` reads a field that no longer exists. It is always false now. Delete that line from the `bestsellers` filter and keep the slug matches. Do not add a replacement rating condition.
2. **`components/home/CategoryGrid.tsx:70`**: `itemCount: "Top Rated"` is an unsupported superlative with no data behind it. Replace with a factual label drawn from the collection itself (for example the real product count for that collection, computed from the data, or "Cotton Canvas"). Do not invent a number. If the field is rendered with a numeric style, keep the style.
3. **`components/product/ProductPageView.tsx:174`**: the label "Verified Atelier Spec" appears on every product page (35 built pages). Nothing is being verified by anyone. Change to "Specifications". The heading beside it already says "Atelier Technical Specifications", so if the two now read as a duplicate, delete the right-hand span and keep the layout (`justify-between` can stay).
4. A comment at `lib/data/products.ts:1479` mentions "seeded reviews". Reword to "legacy alias from test scripts".

## Done when
`node scripts/brand-audit.mjs` prints "All clean." Build exit 0, 88 pages. `grep -rn "Verified Atelier\|Top Rated" dist | head` returns nothing. Report the commit hash and do not say "all passing" without running the audit.
