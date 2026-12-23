# BAZZARO storefront

Astro static storefront with React islands, deployed to Vercel. WordPress/WooCommerce is the sole commerce backend for the public catalogue, editorial guides, inventory, verified checkout and customer order history. Firebase phone authentication remains separate authentication infrastructure.

## Local development

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Astro uses `src/pages/`; the legacy Next.js `app/` prototype is not an active build target. Do not deploy it.

## Data and deployment

- WordPress public products and guides populate the static build. The editorial catalogue can still render when the feed is unavailable, but unconfirmed inventory stays unavailable for purchase.
- Locally curated categories and collections organize the published products. They do not control inventory or orders.
- Never supply payment secrets to the storefront; WordPress/WooCommerce exclusively handles the payment integration and verifies the order amount, currency, stock and payment state.
- Checkout remains paused until exact Woo product/variation mapping, expected quote guard, authenticated Oracle v2 and test-mode gateway pass verification. See [Oracle staging contract](backend/ORACLE-V2-STAGING.md).
- Read [WordPress integration and SEO](backend/LIGHTWEIGHT-WORDPRESS-SEO.md) and [secure Razorpay checkout](backend/RAZORPAY-CHECKOUT.md) before configuring production. See [customer profile contract](backend/CUSTOMER-PROFILE-CONTRACT.md) for account integration.
- See [India keyword research](KEYWORD-RESEARCH-2026-12-23.md) for the measured search terms and category map.

The environment example contains public settings only. Do not commit API secrets.
