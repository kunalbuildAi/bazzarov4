# BAZZARO — Developer & Agent Instructions

## Overview
BAZZARO is an independent Indian luxury atelier e-commerce maison. The platform retails medical-grade 316L surgical stainless steel jewellery (100% waterproof, sweatproof, and anti-tarnish) and 18oz heavyweight GOTS-certified organic cotton canvas carry.

## Stack
- **Runtime**: Node.js (v20+)
- **Framework**: Astro 7.3.8 (Static Site Generation / SSG)
- **UI Engine**: React 19.2.4 (React Islands via `@astrojs/react`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite` & PostCSS)
- **Animation & Scroll**: GSAP 3.15.0 + Lenis 1.3.26
- **State & Storage**: Client-side Zustand/LocalStorage store (`lib/store.ts`)
- **Auth**: Firebase Client SDK 13.0.0 (SMS OTP)
- **Package Manager**: npm (lockfile: `package-lock.json`)

## Commands
| Action | Command | Purpose |
|---|---|---|
| **Install** | `npm install` | Install dependencies |
| **Dev** | `npm run dev` | Run local Astro dev server (`http://localhost:4321`) |
| **Build** | `npm run build` | Compile static output to `dist/` (static pages + sitemap) |
| **Preview** | `npm run preview` | Preview production build locally |
| **Lint** | `npm run lint` | Run ESLint checks |

## Structure
```
bazzaro/
├── .agents/          # Agent rules and local awwwards design skill
├── app/              # Legacy inactive Next.js references; do not use for deployment
├── backend/          # WordPress/WooCommerce integration documentation only
├── components/       # React UI components (home, product, shop, layout, ui)
├── lib/              # Data catalog, JSON-LD schemas, images, store, auth
│   ├── data/         # Static product catalog, categories, collections, FAQ, guides
│   ├── jsonld.ts     # Schema.org structured data generators (Product, Organization, etc.)
│   └── store.ts      # Global cart, wishlist, and currency state store
├── public/           # Static assets, robots.txt, product photography in /images/
├── src/
│   ├── layouts/      # Root layout (Layout.astro with metadata & schema injection)
│   ├── pages/        # Astro page routes (catalog, PDP, collections, guides, feed.xml)
│   └── shims/        # Compatibility shims for next/image, next/link, next/navigation
└── astro.config.mjs  # Astro configuration, sitemap integration, and Vite plugins
```

## Conventions
- **Material Authenticity**: All jewellery is strictly **Surgical 316L Stainless Steel**. Never advertise or claim gold vermeil, 18K gold, or pure gold metallurgy. Color finishes must be designated as `Gold-Tone` or `Metallic`.
- **Domain Canonical**: The live production domain is `https://bazzaro.in`. Never revert or link to `bazzaro.com`.
- **Component Architecture**: Keep Astro pages as static structural wrappers; hydrate client-side interactivity using `client:load` or `client:visible` with React components in `components/`.
- **Images**: Use pre-resolved images via `lib/images.ts` and `productImage()` helper. Never import `node:fs` or `node:path` into client components.
- **Imports**: Always use `@/` alias for project-root path resolution.
- **Surgical Edits**: Edit files with minimal diffs. Avoid full file rewrites or replacing working logic with placeholders.

## Boundaries
- **Always**: Run `npm run build` to verify that all static pages and `feed.xml` compile with exit code 0 before concluding work.
- **Ask first**: Adding new external dependencies, deleting products from `lib/data/products.ts`, altering shipping rates, or modifying payment gateway credentials.
- **Never**: Commit secrets, edit `.env*` or `.git/`, modify files inside `dist/` directly, use placeholders or TODO comments, or commit generated files.

## Environment Variables
Declared in `.env.example`:
- `PUBLIC_SITE_URL`
- `PUBLIC_WORDPRESS_URL` (public catalogue and guides only)
- `PUBLIC_COMMERCE_ORDER_ORIGIN`, `PUBLIC_RAZORPAY_CHECKOUT_ORIGIN`, `PUBLIC_CUSTOMER_ORDERS_ORIGIN` (verified HTTPS only)
- `PUBLIC_FIREBASE_API_KEY`
- `PUBLIC_FIREBASE_AUTH_DOMAIN`
- `PUBLIC_FIREBASE_PROJECT_ID`
- `PUBLIC_FIREBASE_STORAGE_BUCKET`
- `PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `PUBLIC_FIREBASE_APP_ID`

## Documentation
- [SPEC.md](file:///c:/Users/ks209/Documents/kawaki%20clients/bazzaro/SPEC.md): Functional and non-functional requirements, data model, and API specs.
- [DESIGN.md](file:///c:/Users/ks209/Documents/kawaki%20clients/bazzaro/DESIGN.md): Design tokens, art direction, and component design systems.
