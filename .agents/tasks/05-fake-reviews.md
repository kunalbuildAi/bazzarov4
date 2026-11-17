# Task 05: Remove generated reviews and invented social proof

> **OWNER-GATED.** Do not start until the repository owner has confirmed in this thread: "approved: remove generated reviews". This changes visible UI and structured data.

## Why
`lib/data/reviews.ts` (681 lines) manufactures reviews from templates: invented named reviewers with locations, "verified" flags, helpful counts, and a templated fallback that writes leather, nylon and jute reviews for a store that sells stainless steel and cotton canvas ("Patina development is sublime", "Tokyo subway commute"). `lib/jsonld.ts` turns them into `aggregateRating` and `review` schema. That is fabricated reviews in structured data: against Google's review snippet policy (risks a manual action on the whole domain) and against India's Consumer Protection (E-Commerce) Rules on fake reviews. It is also the loudest AI tell on the site.

## Do
1. **Data.** Delete `lib/data/reviews.ts`. Remove `rating` and `reviewCount` fields from `lib/types.ts` Product (and the values from `lib/data/products.ts`) only if they are fabricated; if the owner supplied real values they will say so, and then keep them.
2. **Schema.** In `lib/jsonld.ts`, remove the `aggregateRating` block (~line 116) and the `review` array (~line 131) from the Product schema. Remove the `reviewCount`/`rating` params. Keep everything else in Product (offers, brand, material, sku).
3. **UI.** Remove the review surfaces: `components/product/ReviewList.tsx`, `components/product/RatingRow.tsx`, their usage in `ProductPageView.tsx` and `src/pages/product/[productName].astro`, the review tab/anchor if present, `components/home/TestimonialsUgc.tsx` and its mount in `src/pages/index.astro`, review references in `CategoryGrid.tsx` (the `badge: "Verified 4.9★"` at line ~71 becomes a factual badge such as "316L Steel"), `LookbookInteractive.tsx`, `AccountProfilePageView.tsx`, `src/pages/lookbook.astro`. Close up the layout gaps so no empty section or orphaned heading remains.
4. **Other invented trust numbers.** Grep for counts of customers/orders/ratings/"Verified" badges and remove anything not backed by data in the repo. `CorporateGiftingPageView.tsx:231` mentions "Tier-1 clients": report it, do not edit.
5. Add nothing in their place. A "Reviews" feature can come back when real reviews exist.

## Done when
`fake-social-proof` and the `reviews.ts` structure check PASS. `npm run build` exits 0 with 88 pages (or fewer only if a page existed solely for reviews; state which). `grep -rn "aggregateRating" dist | head` is empty.

## Addendum: one-line text fix (do after the review removal)
6. `components/pages/AboutPageView.tsx:215` renders "316L 316L stainless steel" (a doubled word from an earlier bulk replace). Change it to "316L stainless steel". Do not touch the "2.5 µm" figure above it: that stat is an owner decision, report it. Then `grep -rn "316L 316L" components src lib` must return nothing.
