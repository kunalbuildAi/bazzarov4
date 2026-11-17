# Task 04: Copy and metallurgy

Decision: product copy states physical facts (weight, diameter, finish, closure, care). Stock luxury adjectives and any gold claim go. AGENTS.md invariant: every jewellery piece is Surgical 316L Stainless Steel, and colour is only ever `gold-tone`.

Scope: `components/`, `src/pages/`, `lib/data/` (products, faq, guides, brands, categories, collections), `lib/jsonld.ts`. Skip `lib/data/reviews.ts` (Task 05 deletes it).

## Do
1. **Banned words.** Rewrite the sentence, do not just swap a synonym. Known hits: `HeroSlider.tsx:31`, `JewelleryEditorial.tsx:198`, `WhyBazzaro.tsx:34`, `CollectionDetailPageView.tsx:30`, `CorporateGiftingPageView.tsx:546` ("Seamless Execution"), `ProductAddons.tsx:44`, `lookbook.astro:51,80`, `brands.ts:16`, `faq.ts:37`, `guides.ts:83,84`, `products.ts` (54, 96, 149, 206, 225, 244, 248, 261, 286, 510, 692, 739, 786, 1144, 1379, 1444). Words: effortless(ly), seamless(ly), elevate(s/d), timeless, whisper(-light), unleash, journey, redefine, tapestry, delve.
   - Pattern: "effortless everyday wear" becomes the fact that makes it easy ("3mm hollow tube, 4g a pair, no lobe pull"). "Seamless click-in post closure" becomes "Hinged click closure". "Elevated Basics" in `bestFor` becomes "Everyday Basics". "Elevates basic denim" becomes "Sits well against plain denim".
   - Use only facts already present in the product record (dimensions, material, finish, closure). Invent no specs, numbers, awards or origin claims.
2. **Bespoke.** Keep only in corporate gifting (`CorporateGiftingPageView`, `corporate-gifting.astro`, the gifting FAQ entries). Elsewhere (`guides.ts:41`, etc.) use "custom" or "made to order".
3. **Gold.**
   - Visible copy and SEO fields: "gold hoops", "gold earrings", "gold huggies", "solid gold", "real gold", "liquid gold", "PVD gold", "pairs with gold necklaces" become "gold-tone ..." or "stainless steel ...". Example: `seoDescription: "Aurelia tubular gold hoop earrings ..."` becomes `"Aurelia tubular gold-tone hoop earrings in waterproof 316L stainless steel ..."`.
   - `products.ts` `keywords`/tag arrays (lines ~38 to 650): "chunky gold hoops" becomes "chunky gold-tone hoops", "anti tarnish gold hoops" becomes "anti tarnish gold-tone hoops" (keeps the search intent, makes no metal claim). Do this for every entry.
   - `colors: ["Gold & Pearl Ivory"]`, `["Gold & Midnight Onyx"]` become `"Gold-Tone & Pearl Ivory"`, `"Gold-Tone & Midnight Onyx"`.
   - `guides.ts:6` title "Stainless Steel & PVD Gold Care" becomes "Stainless Steel Gold-Tone Care"; remove "PVD" claims unless the product records state the coating.
   - Hot-stamped "gold foil" on gift boxes (`CorporateGiftingPageView:95`, `faq.ts:67`, `lookbook.astro:109`) is a print finish, not jewellery metal: keep as is.
   - Slug/id strings like `scene-solis-gold` are identifiers: leave them.
4. **Em dashes.** In rendered copy and data strings, replace `—` with a full stop, comma or colon (whichever the sentence wants). Do not touch code comments. Do not use hyphens as a substitute.
5. **Copy tells to scan for while you are in each file** (fix if found, they are not machine-checked): three-item adjective stacks ("sculptural, tactile, timeless"), "not just X, it's Y" constructions, "designed to outlive trends", "a testament to", "celebrating the ...", and headings that are abstract nouns ("Seamless Execution"). Make them plain.
6. **Do not** change product names, prices, slugs, SKUs, image paths, or the 316L statements.

## Needs the owner, do not decide yourself (list in report)
- "Curated in Mumbai & Paris" and any other Paris claim (one occurrence of "paris" in copy, plus the `Joaillerie` collection naming, 49 uses): the brand is an independent Indian atelier. Report where they appear. Do not edit.
- "Gifting Directorate" (4 uses). Report. Do not edit.

## Done when
`slop-word`, `journey-word`, `bespoke`, `gold-claim`, `em-dash` PASS. Build clean (`feed.xml` included), lint clean. Run `grep -rniE "gold" dist/feed.xml | grep -vi "gold-tone"` and confirm empty.
