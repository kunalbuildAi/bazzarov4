# BAZZARO — Product & Technical Specification

## Summary
BAZZARO is an independent direct-to-consumer digital maison combining quiet-luxury aesthetics with industrial-grade durability. The brand retails two distinct physical departments:
1. **Waterproof Fine Jewellery**: Sculptural earrings and talismans cast in medical-grade 316L surgical stainless steel (100% waterproof, sweatproof, and anti-tarnish).
2. **Archival Carry**: Heavyweight 18oz GOTS-certified unbleached organic cotton canvas tote bags engineered for everyday carry at an accessible flat rate of ₹600.

## Problem and Users
- **Problem**: Modern consumers face a dilemma: fine gold jewellery is cost-prohibitive for casual daily wear, while fast-fashion brass/alloy jewellery tarnishes, turns skin green, and oxidizes after water exposure. Similarly, canvas totes on the market are often flimsy polyester blends that lack structural integrity.
- **Target Audience**: Discerning Indian and global consumers seeking minimal, architectural accessories for everyday office, travel, and social wear without fear of oxidation or skin irritation.

## Goals and Non-Goals
### Goals
- Deliver an instant, editorial-grade shopping experience with sub-second page loads.
- Guarantee 100% transparent material truth: 316L surgical stainless steel (zero green skin).
- Maximize organic search discovery and Google Shopping visibility through valid Schema.org microdata and automated feeds.
- Facilitate effortless mobile shopping with sticky add-to-cart, instant bag drawers, and UPI/card checkout.

### Non-Goals
- Marketplace model: BAZZARO does not support third-party vendors.
- Precious metals: BAZZARO does not sell solid gold, silver bullion, or fine diamond investment jewellery.
- Native mobile app: The web storefront is fully responsive; no native iOS/Android binary is required.

## Scope
### Scope: Now
- Full product catalog with 17 stainless steel earrings and 17 canvas totes.
- Homepage with Hero, Jewellery Showcase, Tote Showcase, and Catalog Grid.
- Real-time client-side Cart and Wishlist slide-over drawers with LocalStorage persistence.
- Complete SEO suite with Google Merchant XML feed (`/feed.xml`) and Schema.org rich snippets.
- Comprehensive customer service portal (Shipping, Returns, FAQ, Sustainability, Contact).

### Scope: Later
- Live inventory and price synchronization with WordPress/WooCommerce.
- Automated WhatsApp shipment notification webhooks.
- Multi-currency international checkout (USD, EUR, GBP) with localized taxation.

## Functional Requirements

### FR-1: Catalog Browsing & Category Filtering
- **Trigger**: When a visitor navigates to `/shop/`, `/categories/`, or category landing pages.
- **Behavior**: The system shall render all active products categorized by department (`jewellery`, `canvas`) with dynamic filtering by sub-category, price, and collection.
- **Acceptance Criteria**:
  - [x] Renders all 34 active products with high-resolution photography.
  - [x] Allows filtering by jewellery vs. canvas carry.
  - [x] Displays original price, selling price, and discount percentage badge.

### FR-2: Product Detail Page (PDP) & Gallery
- **Trigger**: When a visitor clicks on any product card or navigates to `/product/[slug]/`.
- **Behavior**: The system shall display the full product specification, high-resolution multi-angle image gallery with lightbox zoom, trust badges, and interactive accordion sections.
- **Acceptance Criteria**:
  - [x] Multi-image gallery with thumbnail rail and touch swipe support.
  - [x] Technical specification card displaying material (`Surgical 316L Stainless Steel`), dimensions, and weight.
  - [x] Shipping estimate calculator and return policy terms.

### FR-3: Cart Drawer & Persistent Bag State
- **Trigger**: When a user clicks "Quick Add", "Add to Bag", or the bag header icon.
- **Behavior**: The system shall add the item to global state, persist it in browser LocalStorage, and smoothly slide open the cart drawer.
- **Acceptance Criteria**:
  - [x] Slide-over cart drawer opening with animated overlay.
  - [x] Quantity adjusters (increment, decrement, remove).
  - [x] Dynamic calculation of subtotal and free shipping qualification (orders ≥ ₹999).
  - [x] Seamless continuation to `/checkout/`.

### FR-4: Wishlist Management
- **Trigger**: When a user toggles the heart icon on any card or PDP.
- **Behavior**: The system shall save the product slug to the user's wishlist in LocalStorage and update the header badge counter.
- **Acceptance Criteria**:
  - [x] Heart icon toggles between empty and filled red state.
  - [x] Header counter updates immediately without page reload.
  - [x] Dedicated `/wishlist/` route displaying saved items.

### FR-5: Automated Google Merchant Center Product Feed
- **Trigger**: When Google Merchant Center crawler requests `https://bazzaro.in/feed.xml`.
- **Behavior**: The system shall dynamically generate an XML RSS 2.0 feed adhering strictly to Google Shopping specifications.
- **Acceptance Criteria**:
  - [x] Distinct `<g:price>` and `<g:sale_price>` ensuring sale price is strictly lower than base price.
  - [x] Mandatory apparel attributes included: `<g:age_group>`, `<g:gender>`, `<g:size>`, `<g:shipping_weight>`.
  - [x] Valid `<g:material>` set to `Surgical 316L Stainless Steel` or `100% heavyweight cotton canvas`.
  - [x] Absolute product and image URLs resolving to `https://bazzaro.in`.

### FR-6: Structured Data & Schema.org Rich Snippets
- **Trigger**: When search crawlers index any page on `https://bazzaro.in`.
- **Behavior**: The system shall inject JSON-LD microdata representing the exact entity model.
- **Acceptance Criteria**:
  - [x] Valid `schema.org/Product` schema on all PDPs with price, availability, and rating.
  - [x] `schema.org/BreadcrumbList` on all hierarchical routes.
  - [x] `schema.org/FAQPage` on FAQ hub and product pages.
  - [x] `schema.org/OnlineStore` on the root layout.
  - [x] Passes Google Rich Results Test with 8 valid items.

### FR-7: Phone OTP Authentication
- **Trigger**: When a user visits `/account/` or accesses order tracking.
- **Behavior**: The system shall initiate phone number verification using Firebase SMS OTP.
- **Acceptance Criteria**:
  - [x] International phone formatting (+91 for India).
  - [x] 6-digit OTP verification input with countdown timer.
  - [x] Session state saved to client storage.

### FR-8: Checkout & Order Submission
- **Trigger**: When a user proceeds from the cart to `/checkout/`.
- **Behavior**: The system shall collect shipping address details, calculate applicable shipping rates, and facilitate payment.
- **Acceptance Criteria**:
  - [x] Address form with PIN code, city, and state autofill.
  - [x] Support for UPI, Credit/Debit cards, Net Banking, and Cash on Delivery.
  - [x] Order confirmation page with summary at `/checkout/success/`.

### FR-9: Homepage Curated Showcases
- **Trigger**: When a visitor lands on `https://bazzaro.in/`.
- **Behavior**: The system shall display curated showcases for both jewellery and canvas carry, followed by a complete 4-column catalog grid.
- **Acceptance Criteria**:
  - [x] `JewelleryShowcase` carousel with category filter pills.
  - [x] `ToteBagsShowcase` carousel with artwork category tabs.
  - [x] `HomeCatalogGrid` displaying all 34 products with "Load More" pagination.

### FR-10: Editorial & Brand Guides
- **Trigger**: When a visitor navigates to `/guides/` or `/lookbook/`.
- **Behavior**: The system shall serve educational articles on metallurgy, canvas care, and bespoke gifting.
- **Acceptance Criteria**:
  - [x] Dedicated article views at `/guide/[topic]/`.
  - [x] Structured `Article` JSON-LD schema on each guide.

## Non-Functional Requirements
- **Performance**: Static HTML pre-rendered at build time; target Google PageSpeed Score ≥ 90 on mobile.
- **Accessibility**: WCAG 2.2 AA compliant contrast (minimum 4.5:1 text-to-background), visible focus rings, and skip-to-content links.
- **Security**: Strict HTTPS enforcement, no API secrets exposed in client bundles, and input sanitization on contact forms.
- **SEO & Discoverability**: Self-referencing canonical URLs, dynamic XML sitemaps, and robots.txt allowing search crawlers while disallowing checkout/cart.

## Data Model
```typescript
interface Product {
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  categorySlug: string;
  subCategorySlug?: string;
  brandSlug?: string;
  description: string;
  details: string[];
  material: string;
  dimensions?: string;
  sizes?: string[];
  colors: string[];
  imageTone: "cream" | "gold" | "black";
  isNew?: boolean;
  stock: number;
  rating: number;
  reviewCount: number;
  bestFor?: string[];
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
}
```

## Decisions
- **Astro SSG over Next.js SSR**: Chosen for zero-JS static baseline performance, lower hosting costs, and optimal SEO crawlability.
- **Surgical 316L Stainless Steel**: Chosen over brass or vermeil for biological inertness, hypoallergenic certification, and 100% waterproof guarantee.
- **Local JSON-LD over third-party app**: Embedded directly in Astro templates to eliminate runtime overhead and ensure immediate crawler availability.
- **Custom XML Route (`/feed.xml.ts`)**: Built natively to eliminate external Shopify/WooCommerce feed subscription costs.

## Open Questions
1. Verify the HTTPS WordPress/WooCommerce catalogue and secure order API, with stock unknown when the remote feed is unavailable.
2. Which third-party SMS gateway or WhatsApp Business API should be connected for post-purchase delivery tracking?
3. Should Razorpay live webhook order ingestion be automated to sync directly with fulfillment partners (e.g. Shiprocket/Delhivery)?

## Status Table
| Requirement | Description | Status |
|---|---|---|
| **FR-1** | Catalog Browsing & Category Filtering | Implemented |
| **FR-2** | Product Detail Page & Multi-Shot Gallery | Implemented |
| **FR-3** | Cart Drawer & Persistent Bag State | Implemented |
| **FR-4** | Wishlist Management | Implemented |
| **FR-5** | Automated Google Merchant XML Feed | Implemented |
| **FR-6** | Schema.org Structured Data & Rich Snippets | Implemented |
| **FR-7** | Phone OTP Authentication | Implemented |
| **FR-8** | Checkout & Order Submission | Implemented |
| **FR-9** | Homepage Curated Showcases & Catalog Grid | Implemented |
| **FR-10** | Editorial & Brand Guides | Implemented |
