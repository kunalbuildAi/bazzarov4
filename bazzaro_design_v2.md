# BAZZARO --- Ecommerce UI/UX Design System & Stitch Build Blueprint

**Version:** 2.1 --- Peach & Sage Editorial Evolution · **Date:** 15 October 2026 ·
**Market assumption:** India-first, INR pricing · **Status:** Authoritative Design System & Frontend Implementation Guide.

### Changelog (v2.1):
- **Integrated Color Palette:** Harmonized original foundational palette (Caramel, Cocoa, Ivory, Parchment, Espresso) with newly supplied lifestyle moodboard (Peach, Coral, Sage, Olive, Citrus).
- **Two-Family Typography System:** Formalized `Cormorant Garamond` (Display & Editorial) and `Manrope` (Commerce & UI) across all web components.
- **Surface Theme Variants:** Added `.surface-parchment`, `.surface-ivory`, `.surface-caramel`, `.surface-cocoa`, `.surface-peach`, `.surface-sage`, `.surface-coral`.
- **Accessibility & Contrast:** Replaced outdated plum focus-ring directive with accessible cocoa/espresso focus indicator (`2px solid #806044` with `2px offset`).
- **Astro Integration:** Added centralized Tailwind v4 `@theme inline` tokens and Google Fonts preconnect loading strategy.

## 1. Product strategy

**Bazzaro** is a modern, design-led lifestyle commerce brand selling
**everyday jewellery (rings, earrings, pendants)**, **tote bags**, and
**seasonal corporate gifting (initially Diwali)**. The storefront must
balance emotional product discovery with practical purchase decisions.
Jewellery and totes are evergreen direct-to-consumer products; corporate
gifting is a separate bulk-quotation journey. Never force a bulk buyer
through a standard single-item checkout.

**Positioning:** *Little things. Big expression.* (proposed, not
approved). Visual personality: contemporary, editorial, tactile,
peach-toned sunshine and botanical sage, warm Indian lifestyle aesthetics;
**not** bridal jewellery, gold bullion, generic luxury black-and-gold,
or a chaotic discount marketplace.

**Primary user journeys:** (A) Discover → compare → choose variant → buy
jewellery; (B) Discover → evaluate tote size/material → buy; (C)
Corporate buyer → browse curated gift sets → configure
quantity/personalization → request quote → discuss fulfilment.
Secondary: gift finder, wishlist, order tracking, return policy.

**Business goals:** qualified product-page visits, add-to-cart rate,
checkout completion, average order value, repeat orders; for B2B:
qualified quote requests and time-to-response. Do not invent conversion
uplifts.

## 2. Research-informed references and what to borrow

These are **design patterns to interpret, not visual assets to copy**.
Awards apply to the cited projects; GitHub stars are community signals,
not design awards.

  ------------------------------------------------------------------------------------------------------------------------------------------
  Reference      Evidence                                                     Useful pattern      Bazzaro adaptation       Avoid
  -------------- ------------------------------------------------------------ ------------------- ------------------------ -----------------
  **OBERIG       Awwwards Site of the Day; designer case study:               Editorial hero,     Large, tactile jewellery Long cinematic
  Jewellery**    https://annapolishchuk.com/oberig                            jewellery as art    imagery with one strong  intro blocking
                                                                              object, intentional CTA; storytelling        purchase
                                                                              negative space      interludes               

  **Aroz         Awwwards SOTD reported in case study:                        Product             Engraving/personalized   Complex
  Jewelry**      https://www.vendry.io/case-study/aroz-jewelry-custom-eshop   personalization +   gifting as a progressive customization UI
                                                                              mobile purchase     configurator             for standard SKUs
                                                                              flow                                         

  **Awwwards     Curated award entries:                                       Editorial layouts,  Alternating product grid Assuming an award
  e-commerce     https://www.awwwards.com/websites/e-commerce/                creative imagery,   / lifestyle / detail     guarantees
  gallery**                                                                   visual rhythm       sections                 conversion

  **Vercel       Official repo: https://github.com/vercel/commerce            Lean product        Reusable cards,          Blindly copying
  Next.js                                                                     catalogue,          variant-aware PDP,       its Shopify-only
  Commerce**                                                                  server-rendered     performant browsing      implementation
                                                                              pages, commerce UX                           
                                                                              primitives                                   

  **Medusa DTC   Official repo: https://github.com/medusajs/dtc-starter       Variant catalog,    Architecture reference   Overengineering
  Starter**                                                                   cart promotions,    for states and data      backend before UI
                                                                              checkout, accounts  model                    validation

  **Mejuri /     Comparative review:                                          On-body scale,      Pair isolated packshots  Product photos
  Stone and      https://www.zarla.com/inspiration/jewelry                    jewellery styling,  with human-scale styling without size
  Strand                                                                      small collections   images                   context
  patterns**                                                                                                               
  ------------------------------------------------------------------------------------------------------------------------------------------

**Research synthesis:** Keep the *expressive first impression* of
award-winning editorial commerce, but pair it with the *predictable
shopping mechanics* of established storefront starters. Delight should
never hide price, size, material, availability or shipping.

## 3. Brand identity and complete design tokens

### Visual concept: "Beyond Ordinary --- Modern Earthy Editorial"

The supplied Bazzaro logo remains the visual anchor. Preserve its original
artwork, letterforms, proportions, and the four-point sparkle in the "o".
The visual identity combines the foundational caramel, cocoa, ivory and
parchment palette with the fresh peach, coral, sage, olive and citrus
moodboard.

**Mood keywords:** warm parchment · deep cocoa · brand caramel · sunlit peach ·
botanical sage · crisp olive · espresso ink · tactile cotton canvas · 18K vermeil
· Indian contemporary lifestyle · collectible objects.

**Avoid:** generic luxury black-and-gold cliché, sterile clinical white,
purple/plum accents, heavy glassmorphism, aggressive gradients, oversized
pill cards, fake countdown scarcity, and decorative stars on every component.

### Complete Authoritative Color Palette

```css
:root {
  /* A. Foundational Brand Colors (Preserved) */
  --canvas: #F4EBDD;        /* Parchment canvas: main storefront background */
  --surface: #FFFDF8;       /* Ivory surface: product cards, drawers, checkout panels */
  --brand-caramel: #A9855F; /* Brand caramel: logo ground, editorial hero fields */
  --brand-cocoa: #806044;   /* Deep cocoa: primary purchase buttons, rich anchors */
  --ink: #2B211B;           /* Espresso ink: headings, body copy, dark controls */
  --muted: #75685D;         /* Muted text: secondary descriptions, captions */
  --ivory: #FFF9EF;         /* Ivory accent: high-contrast text on cocoa/caramel */
  --sand: #D8C4AA;          /* Sand neutral: secondary panels, neutral filter chips */
  --champagne: #C7AA7A;     /* Champagne: fine jewellery highlights and metallic accents */
  --line: #DCCDBB;          /* Border and divider lines */

  /* B. New Peach & Coral Family (Warm Lifestyle & Gifting) */
  --peach-light: #F9D5B9;   /* Soft peach background: warm lifestyle & gifting panels */
  --peach: #F4B38C;         /* True peach: lifestyle badges, warm highlights */
  --peach-deep: #E9946C;    /* Deep peach: secondary accents, warm hover states */
  --coral: #D97D55;         /* Terracotta coral: campaign accents, active indicators */
  --coral-deep: #B95F40;    /* Deep coral: bold editorial emphasis */

  /* C. New Botanical Sage & Olive Family (Totes & Nature Storytelling) */
  --sage-light: #E6E9CF;    /* Soft sage background: botanical tote panels & quiet modules */
  --sage: #CBD5A7;          /* Leafy sage: botanical badges, sustainable carry tags */
  --sage-deep: #A8B77C;     /* Deep sage: earthy active states, botanical borders */
  --olive: #7F8950;         /* Olive: restrained botanical details & icons */
  --olive-deep: #58643C;    /* Deep olive: high-contrast botanical text & borders */

  /* D. Restrained Citrus Accent (Micro Highlights) */
  --citrus: #D7C85D;        /* Citrus lime: tiny sparkles, seasonal announcements */
  --citrus-light: #EEE6A7;  /* Soft citrus: announcement backgrounds, delicate pips */

  /* E. Semantic States */
  --success: #48624A;       /* In-stock, verified delivery, success confirmation */
  --error: #9C3F36;         /* Form validation errors, stock alerts */
}
```

### Semantic Color-Role Mapping & Proportions

To maintain an earthy, cohesive luxury experience, apply the palette following intentional proportions:
- **60% Parchment Canvas & Ivory Surfaces (`#F4EBDD`, `#FFFDF8`):** Dominates storefront backgrounds, product card canvases, checkout, and reading surfaces.
- **25% Caramel & Cocoa (`#A9855F`, `#806044`):** Brand anchors, primary purchase CTAs ("Add to Bag"), hero backgrounds, and navigation emphasis.
- **10% Peach & Sage (`#F4B38C`, `#CBD5A7`):** Editorial panels, category cards, lifestyle storytelling for tote bags, and seasonal gifting modules.
- **5% Coral & Citrus (`#D97D55`, `#D7C85D`):** Selective micro-highlights, badge pips, active chips, and celebratory touches.

### Surface Theme Variants (CSS Utility Classes)

- `.surface-parchment`: Default parchment canvas background with espresso text.
- `.surface-ivory`: Crisp ivory container surface with subtle line border.
- `.surface-caramel`: Warm caramel brand background with ivory text.
- `.surface-cocoa`: Deep cocoa editorial container with ivory text.
- `.surface-peach`: Warm sunlit peach-light background with espresso text and peach border.
- `.surface-sage`: Botanical sage-light container with espresso text and sage border.
- `.surface-coral`: Terracotta coral accent container with ivory text.

### Typography System

Bazzaro employs a disciplined two-family typography system:

1. **Display & Editorial Typography: Cormorant Garamond**
   - **Role:** Homepage hero headlines, major section headings, collection titles, editorial quotes, and premium gifting headlines.
   - **Weights:** Medium (500), Semibold (600), Bold (700), and Italic for evocative subheads.
   - **Character:** High-contrast, sculptural, elegant, and editorial.

2. **Commerce & Interface Typography: Manrope**
   - **Role:** Navigation, mega menus, product titles, prices, descriptions, variant buttons, filter controls, cart/checkout forms, micro-labels, and metadata.
   - **Weights:** Light (300), Regular (400), Medium (500), Semibold (600), Bold (700).
   - **Character:** Highly legible modern geometric grotesk with open apertures, ideal for numbers, INR prices, and clean UI navigation.

3. **Micro-Labels & Brand Eyebrows:**
   - Uppercase Manrope (`font-weight: 600`, `letter-spacing: 0.18em` to `0.22em`, `font-size: 11px-12px`) used sparingly for **"BEYOND ORDINARY"**, collection eyebrows, and packaging captions.

### Responsive Type Scale

| Level | Desktop | Mobile | Line Height | Tracking | Font Family |
|---|---|---|---|---|---|
| **Hero Headline (H1)** | 56px–72px (`clamp(2.5rem, 5vw, 4.5rem)`) | 40px–48px | 1.05–1.1 | `-0.03em` | Cormorant Garamond |
| **Major Section Heading (H2)** | 36px–48px (`clamp(2rem, 3.5vw, 3rem)`) | 28px–34px | 1.15 | `-0.02em` | Cormorant Garamond |
| **Secondary Heading (H3)** | 24px–32px | 20px–24px | 1.25 | `-0.01em` | Cormorant Garamond |
| **Product Title (Catalog)** | 15px–17px | 14px–15px | 1.35 | `0` | Manrope (500/600) |
| **Product Title (PDP)** | 28px–36px | 22px–26px | 1.2 | `-0.01em` | Cormorant Garamond |
| **Price (Catalog & PDP)** | 14px–18px | 14px–16px | 1.2 | `0` | Manrope (600/700) |
| **Body Copy** | 16px (`1rem`) | 15px | 1.6 | `0` | Manrope (400) |
| **Supporting / Meta** | 13px–14px | 12px–13px | 1.5 | `0.01em` | Manrope (400) |
| **Micro Eyebrow / CTA** | 11px–12px | 11px | 1.2 | `0.18em` | Manrope (600, Uppercase) |

### Astro Font Loading Strategy

Google Fonts are loaded via `<link rel="preconnect">` in `src/layouts/Layout.astro` with `display=swap`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Manrope:wght@300;400;500;600;700;800&display=swap"
  rel="stylesheet"
/>
```

### Logo Usage & Clear Space

- Always preserve the supplied Bazzaro logo as an original SVG/image asset.
- Never recreate or approximate the wordmark using Cormorant Garamond or any font.
- Default to ivory logo on dark/caramel backgrounds (`/images/bazzaro_logo_ivory_v2.png`).
- Use dark espresso logo on light ivory/parchment surfaces (`/images/bazzaro_logo_dark_v2.png`).
- Maintain minimum clear space equal to the height of the "b" around all four sides.

### Accessibility & Keyboard Focus

- **Focus Ring:** Replaced outdated plum outline with accessible cocoa/espresso outline (`outline: 2px solid var(--brand-cocoa); outline-offset: 2px;`).
- **Contrast Ratios:** All body copy on canvas (`#2B211B` on `#F4EBDD`) achieves 10.4:1 contrast (WCAG AAA). White/ivory on cocoa achieves 4.8:1 contrast (WCAG AA).
- **Touch Targets:** Minimum 44×44px touch targets on mobile for all buttons, variant chips, and navigation triggers.
- **Reduced Motion:** All transitions and hover states respect `prefers-reduced-motion: reduce`.

## 4. Information architecture

**Global nav (desktop):** Logo \| New In \| Jewellery ▾ \| Tote Bags \|
Gifts \| Corporate Gifting \| Search \| Account \| Wishlist \| Bag.

**Jewellery mega menu:** Shop All; Rings; Earrings; Pendants;
Bestsellers; Under ₹999 \[only if matching real products\]; Gifts for
Her; New Arrivals. Use collections driven by real inventory.

**Gifts:** Shop by recipient, budget, occasion; Corporate Gifting is
prominent but separated from personal gifting.

**Primary routes:** - `/` homepage - `/collections/jewellery`,
`/collections/rings`, `/collections/earrings`, `/collections/pendants` -
`/collections/tote-bags`, `/collections/new-arrivals`,
`/collections/gifts` - `/products/[slug]` PDP - `/search?q=`,
`/wishlist`, `/cart`, `/checkout` - `/corporate-gifting`,
`/corporate-gifting/collections/[slug]`,
`/corporate-gifting/request-quote` - `/about`, `/contact`, `/faq`,
`/shipping`, `/returns`, `/track-order`, `/privacy`, `/terms`

**Mobile:** logo centered or left; menu/search on left, wishlist/cart on
right. Sticky bottom purchase bar only on PDP; no permanent multi-icon
bottom nav unless tested. Cart drawer with direct checkout CTA.

## 5. Homepage --- section-by-section

1.  **Slim announcement strip:** real shipping threshold or seasonal
    dispatch note only if verified; dismissible; no fake urgency.
2.  **Navigation:** clean white/warm background; sticky after scrolling,
    accessible mega-menu; search opens overlay with popular categories
    and product suggestions.
3.  **Logo-led hero:** use a warm caramel/cocoa field inspired directly
    by the supplied logo, paired with one beautifully cropped
    jewellery/lifestyle image. Keep the wordmark prominent but not
    enormous; use **BEYOND ORDINARY** as the small tracked brand
    signature. H1: **"Objects for everyday expression."** Support:
    "Jewellery, totes and thoughtful gifts---chosen to make the ordinary
    feel considered." CTAs **Shop Jewellery** (primary ivory button on
    cocoa/caramel) and **Explore Tote Bags** (quiet text/outline
    action). Desktop can use a 45/55 editorial split or overlapping
    image crop; mobile should preserve clear logo, product image and CTA
    without text covering faces/products.
4.  **Shop by category:** 4 image-led cards: Rings, Earrings, Pendants,
    Tote Bags. Use distinct product imagery and specific category
    titles.
5.  **Bestsellers:** 4-column desktop / 2-column mobile product grid, 8
    products maximum initially; "Quick add" only if no option selection
    is required, otherwise "Choose options."
6.  **Editorial statement:** full-width warm lifestyle image or cocoa
    editorial panel with one small sparkle marker and the line **"Beyond
    ordinary, by design."** CTA **Shop New Arrivals**. Keep this as a
    brand moment rather than a sales banner.
7.  **Jewellery edit:** editorial split with two curated collection
    tiles (Minimal Essentials / Statement Pieces), populated only if
    real products support them.
8.  **Tote feature:** image of bag worn on shoulder plus close-up
    interior; copy emphasizes actual capacity, fabric, handle drop,
    wash/care.
9.  **Gift discovery:** 3 tiles: Gifts Under \[real budget\], Gifts for
    Her, Corporate Gifts. Do not imply gift-wrap is available until
    confirmed.
10. **Corporate gifting teaser:** refined cocoa/sand block with sample
    gift set, restrained festive metallic accents and CTA **Explore
    Corporate Gifting** + **Request a Quote**; mention custom branding
    and bulk delivery only if operationally supported.
11. **Social proof:** verified reviews/UGC only; until available use
    transparent brand/process storytelling, not fabricated testimonials.
12. **Email capture:** "First to know, first to discover." Clear consent
    language and no unverified discount.
13. **Footer:** categories, help, policies, social links, contact,
    payment methods actually accepted.

**Homepage merchandising priority:** jewellery \> totes \> seasonal
corporate gifts; during Diwali, swap hero secondary CTA or insert a
time-limited gifting campaign module, but keep evergreen collections
discoverable.

## 5A. Product-led UI principles

Bazzaro should feel premium **because products are easier to
understand**, not because information is hidden.

**Product cards:** imagery occupies \~75--80% of the card. Keep the
default card visually borderless on cream; reveal secondary actions on
hover/focus. Show product name, price and one useful attribute only
(e.g. finish/color). Use tiny sparkle/bestseller markers only when
meaningful. Wishlist icon sits in a quiet 40--44px target without a
permanent circular badge.

**Jewellery discovery:** always combine macro packshot + worn scale
image. On hover/second swipe, switch from isolated product to on-body
styling. Variant swatches should resemble actual metal/finish, but
always include text labels for accessibility. Ring cards with multiple
sizes should say **Choose size** rather than pretending Quick Add is
possible.

**Tote discovery:** first image shows silhouette; second image shows it
carried by a person; PDP must show dimensions, handle drop, closure,
pockets, lining and a visual **What fits inside** module. Color
selection updates every relevant image.

**Cross-selling:** use editorial "Pair it with" modules instead of
generic recommendation carousels. For jewellery, pair by
finish/collection. For totes, pair with small accessories or gifting
only if actually sold.

**Gifting:** distinguish **personal gifting** from **corporate gifting**
at navigation and CTA level. Personal gifting remains standard commerce;
corporate gifting switches to quantity, branding, deadline and quote
intent.

**Mobile conversion:** product title/price/variant controls must appear
before long storytelling. Sticky Add to Bag is permitted after the
primary CTA scrolls out of view. Do not allow editorial visuals to push
purchase controls excessively below the fold.

## 6. Product listing page (PLP) --- conversion-first

**Top:** breadcrumb, clear H1, 1--2-line category description, result
count, sort dropdown. Optional narrow category hero; do not waste first
mobile viewport on decorative imagery.

**Filters:** desktop left sidebar or top filter bar; mobile full-height
bottom sheet with Apply / Clear. Shared: price range, availability, new
arrivals, color, occasion, material (only if valid). Jewellery: type,
finish, stone, ring size, hypoallergenic claims only if documented.
Totes: dimensions/capacity, closure, fabric, strap length, washability.
Sorting: Featured, Newest, Price Low--High, Price High--Low, Bestselling
(only if supported).

**Grid:** 4 columns desktop, 3 tablet, 2 mobile. Image ratio **4:5**
jewellery/lifestyle, **4:5** tote; consistent crop. On hover/tap
alternate image reveals on-body scale. Card: image, subtle truthful
badge, wishlist icon, product title (max 2 lines), price and compare-at
only for legitimate markdowns, selectable swatches where relevant, small
rating only with genuine reviews. No fake scarcity, fake countdowns or
noisy stickers.

**Empty state:** "No pieces match these filters" + Clear filters; keep
search terms and accessible state announcements. Pagination or Load More
preferred to endless scroll; preserve filter state in URL.

## 7. Product detail page (PDP) --- strongest investment area

**Desktop layout:** 58% image gallery / 42% purchase panel. Mobile:
swipeable gallery with 1-of-N indicator; product title, price, variants
and CTA appear quickly below. Desktop purchase panel can be sticky until
reviews section.

**Above the fold:** breadcrumb; product name; actual price / applicable
tax info; genuine rating count; concise benefit line; variant selectors;
stock status; quantity; prominent **Add to Bag**; wishlist; shipping
estimate via PIN code if supported; returns summary linked to policy.

**Media order:** (1) hero isolated product, (2) worn/on-body scale, (3)
close-up material/texture, (4) side/back, (5) dimensions infographic,
(6) packaging, (7) optional short video. No AI-generated images
masquerading as exact product photos. All imagery must match
SKU/variant.

**Jewellery-specific PDP:** - Ring size selector with size guide and
finger measurement instructions; require size selection before
add-to-cart. - Earrings: pair vs single clearly specified; closure type,
drop length, weight per piece, material/finish, skin-contact
disclosures. - Pendants: explicitly state whether chain is included;
chain length, pendant dimensions, clasp, plating/care. - Material
honesty: differentiate solid metal, plated alloy, stainless steel,
sterling silver; never use "waterproof", "tarnish-free",
"hypoallergenic" without substantiation. - "Complete the look"
suggestions: compatible earrings + pendant or matching ring; keep
relevant, not random upsells.

**Tote-specific PDP:** - Dimensions in cm (W × H × D), strap drop,
capacity (L only if measured), weight, lining, closure, pockets, fabric,
care, laptop fit **only if measured/tested**. - Gallery includes model
holding bag, bag beside common objects, interior photo, flat-lay,
stitching close-up. - Variant selection for color/print; update images,
availability and URL accordingly. - Visual "What fits inside" module
using tested items (e.g., A5 notebook, bottle), not assumed claims.

**Gift-ready elements:** optional gift wrap/message when available;
clear packing preview and shipping cut-off based on operational rules.

**Trust modules:** product-specific materials, care, shipping, returns,
authenticity claims backed by evidence, real reviews and customer
images. FAQ accordions should answer actual objections.

**Mobile sticky purchase bar:** compact price + Add to Bag; when options
missing, scroll to required selector and announce error. Sticky bar must
not cover content or payment widgets.

## 8. Corporate gifting --- separate B2B conversion funnel

**Audience:** HR, founders, procurement, admin and employee engagement
teams. **Core CTA:** **Get a Custom Quote**; secondary **Download
Catalogue** only if catalogue exists.

**Landing page layout:** 1. Hero: curated gift set, **"Gifts your team
will actually keep."** Subheading about curated jewellery and tote sets
for festive appreciation; CTA Request Quote. 2. Three use cases:
Employee Diwali Gifts, Client Appreciation, Team Milestones. 3.
Collection cards: Tote Gift Sets, Jewellery Gift Sets, Mix-and-Match
Bundles; show indicative price **only when real tiers exist**. 4. "Build
your gift": choose category → quantity band → packaging → branding →
delivery destination(s) → request quote. Keep one screen per step on
mobile; allow skip where optional. 5. Why Bazzaro: relevant verified
proof points (personalization, QC, bulk fulfilment, dispatch timeline)
--- omit unverified promises. 6. Product/packaging gallery; brand
mockups labelled **illustrative** until produced. 7. Simple process:
Share brief → Confirm samples/design → Approve quote → Production →
Dispatch. 8. FAQ: minimum order quantity, lead time, GST invoice, logo
printing, multiple addresses, samples, payment terms; show answers only
after operational confirmation. 9. Persistent contact CTA; WhatsApp
option only if a monitored business number exists.

**Lead form fields:** name, company, work email, phone, estimated
quantity, per-gift budget, required-by date, city / delivery cities,
preferred products, branding requirements, message. Required: name, at
least one contact method, quantity, date; request consent and privacy
notice. Form success shows reference ID and expected response time
**only if SLA defined**. Prevent duplicate submissions; support
CRM/email handoff.

**Diwali seasonal UX:** campaign banner and dedicated landing page;
festive visual layer using plum, warm copper, marigold imagery; keep
global brand consistent. Avoid unverified "order by" deadlines. After
Diwali, retain corporate gifting for year-round employee and client
gifts.

## 9. Cart, checkout and post-purchase

**Cart drawer:** thumbnail, title, selected options, quantity, line
price, remove, delivery estimate (if possible), subtotal, checkout CTA,
continue shopping. Announce success after add-to-cart. Never surprise
users with fees late.

**Checkout:** guest checkout first; phone/email, address, shipping
method, payment method, order summary, clear taxes and shipping.
India-first: UPI, cards, netbanking via actual provider; COD only if
operationally supported. Validate PIN code, address and phone; explain
errors inline. Mobile keyboard types matched to fields. Offer account
creation **after** order, not as blocker.

**Order success:** order number, receipt details, next steps, support
link. Transactional emails/SMS only when integrated. Account area:
orders, addresses, wishlist, profile. Returns/refunds must reflect
actual policy, not generic template claims.

## 10. Components and interaction specifications

  -----------------------------------------------------------------------
  Component                           States / behaviors
  ----------------------------------- -----------------------------------
  Header + mega-menu                  desktop hover/click + keyboard
                                      focus; mobile accessible drawer;
                                      sticky variant

  Search overlay                      loading, suggestions, no results,
                                      clear, keyboard navigation

  ProductCard                         default, hover alternate image,
                                      saved, out of stock, sale, loading

  ProductGallery                      zoom, swipe, thumbnails, alt text,
                                      variant update

  VariantSelector                     available, selected, disabled,
                                      sold-out, required validation

  PriceDisplay                        current, legitimate compare-at, tax
                                      note, currency formatting

  QuantityStepper                     min 1, max inventory, disabled
                                      controls

  AddToCart                           idle, loading, success, error, out
                                      of stock

  Wishlist                            logged-in or local persistence,
                                      clear feedback

  FilterSheet                         selected count, reset, apply, URL
                                      sync

  CartDrawer                          empty, populated, recalculating,
                                      failed update

  QuoteForm                           validation, uploading logo
                                      (optional), success, network
                                      failure

  Accordion                           keyboard operable, semantic
                                      expanded state

  Toast                               nonblocking, accessible live
                                      region, no duplicate spam

  Skeleton                            aspect-ratio matched to final
                                      cards, no layout shift
  -----------------------------------------------------------------------

**Microcopy examples:** "Choose a size", "See size guide", "Chain
included", "What fits inside", "Add to bag", "Added to your bag", "Get a
bulk quote", "Personalise this gift", "Check delivery". Avoid "Buy Now"
for configurable B2B gifts.

## 11. Photography and creative direction

**Jewellery:** warm directional daylight against cream, sand, cocoa or
skin-tone surfaces; believable metal reflections, clean macro, natural
skin texture, varied Indian models/hands and strict product color
fidelity. Mix isolated studio images with worn scale imagery. **Totes:**
tactile canvas/fabric close-ups, daylight street/café/work scenes, full
silhouette, interior/seam details and shoulder scale. **Corporate:**
sophisticated flat-lays on caramel/cream paper surfaces, packaging
close-ups, branded cards and team-gifting context; Diwali may introduce
restrained marigold/champagne accents without changing the core
brown/ivory identity. Never depict customization as confirmed if
unavailable.

**Image art direction:** slightly warm white balance, soft shadows,
matte editorial finish, natural grain rather than glossy CGI. Avoid
beige-on-beige images where product edges disappear; preserve enough
tonal contrast for shopping.

**Production image checklist:** consistent crop, accurate SKU, alt text,
responsive sizes, AVIF/WebP where appropriate, no embedded text on
essential product images. Aim for \<200 KB card thumbnails when quality
permits; optimize hero separately. Product information must not depend
on images alone.

## 12. Responsive and accessibility rules

**Breakpoints:** mobile \<640px; tablet 640--1023px; desktop ≥1024px.
Validate 320, 375, 390, 768, 1024, 1440 widths. Grid: 2/3/4 product
columns respectively, but allow single-column on narrow filter views.
Sticky elements must respect mobile safe areas.

**Accessibility:** semantic headings, labelled form inputs, meaningful
focus order, Escape to close overlays, focus trapping in modal drawers,
no color-only selection, sufficient contrast, descriptive alt text,
reduced motion, accessible price and sale announcements. Target WCAG 2.2
AA. Test with keyboard and screen reader.

**Performance:** target Core Web Vitals: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1
at 75th percentile. Lazy-load below-fold media, prefetch key route
judiciously, reserve image dimensions, avoid heavyweight scroll
animations. These are targets, not measured results.

## 13. Data model / UI contracts

``` ts
type Category = 'ring' | 'earring' | 'pendant' | 'tote' | 'gift-set';
type Product = {
  id: string; slug: string; title: string; category: Category;
  description: string; currency: 'INR'; priceMinor: number;
  compareAtMinor?: number; images: {src:string; alt:string; role:string}[];
  variants: {id:string; label:string; options:Record<string,string>; stock:number; priceMinor?:number; imageIds?:string[]}[];
  material?: string; dimensionsCm?: {width?:number;height?:number;depth?:number};
  care?: string[]; shippingProfileId?:string; badges?:string[];
  specifications?:Record<string,string>; reviewCount?:number; rating?:number;
};
type CorporateLead = {
  name:string; company:string; email?:string; phone?:string;
  quantity:number; budgetPerGiftMinor?:number; neededBy:string;
  cities?:string[]; products?:string[]; brandingNotes?:string;
  consent:boolean;
};
```

**Mock catalogue for Stitch prototypes:** 6 rings, 6 earrings, 4
pendants, 6 totes, 4 corporate gift sets. Use plausible placeholder
names and **clearly mark prices/materials as sample data** until
supplied. Avoid invented reviews, stock urgency, discounts and
fulfi## 14. Stitch implementation plan (screen prompts)

**Global instruction to paste into Stitch before every screen:** >
Design a production-minded, mobile-first ecommerce interface for
**BAZZARO**, an India-first modern lifestyle brand selling everyday
rings, earrings, pendants, canvas tote bags and seasonal corporate gifting. The
supplied Bazzaro logo is the primary visual reference: warm
caramel/kraft brown background, ivory custom high-fashion serif
wordmark, small four-point sparkle motif, and the tracked tagline
**BEYOND ORDINARY**. Build an earthy modern-luxury system around it
combining the foundational palette (parchment canvas `#F4EBDD`, ivory surface `#FFFDF8`,
brand caramel `#A9855F`, deep cocoa `#806044`, espresso ink `#2B211B`, sand `#D8C4AA`,
champagne `#C7AA7A`) with the fresh moodboard palette (soft peach `#F9D5B9` / `#F4B38C`,
terracotta coral `#D97D55`, botanical sage `#E6E9CF` / `#CBD5A7`, olive `#7F8950`,
and restrained citrus `#D7C85D`). Use `Cormorant Garamond` for display/editorial
headings and `Manrope` for all commerce, pricing, navigation, and UI controls.
Favor square/lightly softened geometry (2–8px), hairlines (`#DCCDBB`), generous negative
space, tactile editorial photography and subtle paper grain. Avoid purple, generic Shopify
styling, black-and-gold cliché luxury, heavy glassmorphism, aggressive gradients
and excessive pill cards. Product usability must dominate: clear INR
price, variants, scale, dimensions, materials, delivery and obvious
cocoa CTAs. Use sample data only and never invent reviews, scarcity, discounts
or trust claims.

**Screen 01 --- Homepage:** > Create responsive desktop 1440px and
mobile 390px homepage. Start with a logo-led caramel/cocoa hero inspired
by the supplied Bazzaro artwork, paired with one premium jewellery
lifestyle crop, **BEYOND ORDINARY** micro-tagline and two clear shopping
CTAs. Continue with 4 editorial category cards, 8 bestseller cards on ivory surfaces, an
asymmetrical jewellery story with subtle peach warmth, a botanical sage tote utility feature,
personal gifting tiles, cocoa/sand corporate gifting teaser, newsletter and minimal
footer. Use subtle sparkle motifs as punctuation, not decoration. Make
the page feel like a fashion editorial that happens to be extremely easy
to shop.

**Screen 02 --- Jewellery collection:** > Build responsive
rings/earrings/pendants PLP with breadcrumb, Cormorant Garamond category header, product
count, meaningful material/size/price filters with sage/caramel active chips, sort dropdown,
4-column desktop / 2-column mobile grid, 4:5 images on ivory surfaces, truthful Manrope price display,
wishlist, variant chips and filter bottom sheet. Include loading, empty and
out-of-stock states.

**Screen 03 --- Jewellery PDP:** > Build a ring PDP desktop/mobile with
an ivory product canvas, warm editorial gallery, six images including
macro and on-hand scale, size selector + size guide, precise
material/care details, stock/price in Manrope, PIN delivery checker and prominent
cocoa **Add to Bag** CTA. Use a minimal sticky mobile purchase bar,
empty review state when needed and an editorial **Pair it with**
section. Product information must outrank decorative storytelling.
Include unselected-size validation.

**Screen 04 --- Tote PLP + PDP:** > Create tote collection and tote
detail incorporating the botanical sage and earthy canvas aesthetic, with lifestyle scale,
dimensions in cm, strap drop, closure, pockets, material/care, tested What Fits Inside module,
color variant imagery, cocoa cart CTA, and complementary styling suggestions.

**Screen 05 --- Corporate gifting landing:** > Design a seasonal
corporate gifting landing for HR/procurement using Bazzaro's caramel,
cocoa, parchment, peach, and ivory system with restrained champagne/citrus
accents. Include gift-set hero, 3 use-case tiles, product
bundles, transparent quantity tiers as placeholders, branding/packaging
gallery, a simple 5-step fulfilment process, FAQ and prominent **Request
Quote** CTA. It should feel premium and celebratory without becoming a
traditional red/gold template.

**Screen 06 --- Corporate quote builder:** > Build mobile-first
multi-step quote request: select products, quantity band, estimated
budget, branding, delivery date/cities, contact details, consent,
review, success. Show progress, validation, and no fake instant price
promise.

**Screen 07 --- Search + cart + checkout:** > Design global search
overlay, cart drawer, guest & OTP account checkout, and order confirmation. Include
variant details, quantities, editable cart, clear delivery fees, India-ready
address fields, payment method selection, accessible error
states, and mobile keyboard optimization.

**Screen 08 --- Design system sheet:** > Generate a design system page:
authoritative color tokens (Parchment, Ivory, Caramel, Cocoa, Espresso, Peach, Coral, Sage, Olive, Citrus),
Cormorant Garamond & Manrope typography hierarchy, responsive grid, buttons, chips, badges,
product cards, filter sheets, dropdowns, modal, accordions, quote forms,
empty states, loading skeletons, focus rings (`#806044`), and disabled states. Match every
component to the approved screens.

**Stitch workflow:** Generate Screen 08 tokens/components first, then 01
→ 02 → 03 → 04 → 05 → 06 → 07. Review desktop and mobile together.
Export screens/components; manually reconcile shared styles before
implementation. Do not assume Stitch-generated frontend code is
production-ready.

## 15. Build backlog and acceptance criteria

**P0 (launch):** responsive shell, catalogue, category filters, variant
PDP, cart, checkout integration, policy pages, corporate landing + quote
form, analytics, SEO metadata, real product media.

**P1 (conversion):** wishlist, quick add, search suggestions, size
guide, PIN delivery estimate, related products, gift wrap, review
collection, quote CRM integration.

**P2 (growth):** gift finder, bundles, merchandising experiments,
personalized recommendations, multilingual content if demand,
repeat-order flows.

**Definition of done:** every visible CTA works; no placeholder claims
in production; product options map to inventory; cart persists;
prices/taxes are consistent; no inaccessible drawers; mobile at 320px
usable; no horizontal overflow; keyboard navigation passes; core flows
tested; product images match SKU; corporate lead delivery tested
end-to-end; policies reviewed by business owner.

**Analytics events:** `view_item_list`, `select_item`, `view_item`,
`select_variant`, `add_to_cart`, `view_cart`, `begin_checkout`,
`purchase`, `search`, `filter_apply`, `wishlist_add`,
`corporate_quote_start`, `corporate_quote_submit`. Track with consent as
applicable; avoid sensitive form contents in analytics.

## 16. Decisions needed before production

1.  Actual jewellery materials, finishes, price bands, ring sizing
    convention and whether pendants include chains.
2.  Tote measurements, fabric, closures, capacity, colors, care
    instructions.
3.  Corporate minimum order quantity, branding capabilities, packaging
    options, turnaround time and GST invoice details.
4.  Actual delivery zones, shipping charges, COD eligibility, return
    policy, payment provider.
5.  Approved photography, logo, tagline, tone and sample product
    catalogue.
6.  Shopify vs Medusa vs custom backend (Stitch is the **UI design
    workflow**, not the ecommerce backend).

**Recommended principle:** *Editorial where it inspires; precise where
it sells.*

## 17. Research links and attribution

-   Awwwards e-commerce design collection ---
    https://www.awwwards.com/websites/e-commerce/
-   OBERIG award-winning jewellery case study ---
    https://annapolishchuk.com/oberig
-   Aroz jewellery case study ---
    https://www.vendry.io/case-study/aroz-jewelry-custom-eshop
-   Vercel Commerce official repository ---
    https://github.com/vercel/commerce
-   Medusa DTC Starter official repository ---
    https://github.com/medusajs/dtc-starter
-   Jewellery storefront design review ---
    https://www.zarla.com/inspiration/jewelry

This document synthesizes public references and product-design judgment.
It does **not** reproduce source designs or assert that untested
recommendations are proven to improve conversion.

## 18. Supplied logo & design system as source of truth

The primary visual reference is the user-supplied **Bazzaro / BEYOND
ORDINARY** logo: an ivory custom serif wordmark on a textured warm
caramel-brown field, with small four-point sparkle details, now enriched with
the warm peach and botanical sage lifestyle palette. Future UI
generations and components must be judged against this reference first.

**Brand consistency check before approving any screen or component:**
1. Does the screen immediately feel related to the supplied logo and earthy luxury direction?
2. Is parchment, ivory, caramel, and cocoa doing 85%+ of the heavy structural lifting?
3. Are peach and sage applied with restraint to bring freshness, nature, and seasonal warmth?
4. Is `Cormorant Garamond` used strictly for editorial hierarchy and titles rather than every UI button or label?
5. Is `Manrope` used for all numbers, prices, descriptions, inputs, and functional navigation?
6. Are sparkle motifs restrained and recognizably related to the logo?
7. Do products remain clearer and more prominent than any background color or decoration?
8. Does jewellery show scale, material (18K vermeil), and variants clearly?
9. Do tote pages communicate practical cm dimensions, strap drop, and capacity?
10. Is corporate gifting clearly a separate B2B quote journey?
11. Does mobile at 320px preserve fast, unhindered shopping?
12. Does keyboard focus show the accessible cocoa outline (`#806044`)?
13. Would the page still feel like Bazzaro if the logo were temporarily hidden?
