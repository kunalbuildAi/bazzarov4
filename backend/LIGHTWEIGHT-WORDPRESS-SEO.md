# BAZZARO: lightweight WordPress and AI search visibility

> **Historical contract:** The isolated Oracle v2 candidate differs. Follow [ORACLE-V2-STAGING.md](ORACLE-V2-STAGING.md) for current route shapes and release gates. Active checkout is paused, and no historical checkout-capability, guest or hosted-checkout route is used.

Keep Astro/Vercel for public customer pages and existing Oracle WordPress/WooCommerce for editorial content, canonical products/stock and persisted orders. Do not migrate the storefront or replace the existing database. WordPress remains the admin/editorial source, not a second public shop competing for indexation. The existing public `/api/commerce/bazzaro/v1/guides` endpoint returned six published articles during the audit; frontend validates the payload and produces static `/guide/{slug}/` pages. The legacy public HTTP proxy is restricted to product/guide reads; replace those upstreams with a verified HTTPS endpoint when provisioned. No order information is allowed through the legacy proxy.

## Lightweight host checklist (requires secure Oracle access)
1. Inventory active plugins/themes/containers without exposing secrets or reading private customer rows. Keep only necessary WordPress core, WooCommerce, Razorpay, the BAZZARO API integration and verified operational/security dependencies. Do not delete existing plugins, databases or related services before a backup and staging validation.
2. Terminate valid HTTPS on a verified DNS name; use loopback containers, narrow firewall and authenticated admin. Keep WordPress REST public reads limited to published product/catalogue and articles. Close public unauthenticated order history. The secure v2 order and payment contract is in `RAZORPAY-CHECKOUT.md`.
3. Maintain a single authoritative editorial source: WordPress published articles returned by the custom guides endpoint (`slug`, `title`, `excerpt`, `content` plain-text paragraphs, `category`, `publishedAt` ISO date, `readTime`). Preserve real dates and stable slugs. Rebuild the Vercel storefront via a protected server-side deploy hook on publish/update; never expose hook tokens. Verify that journal, article, sitemap, canonical URL and feed reflect the same published revision. Keep the static fallback useful during read outages; avoid duplicating the public WordPress articles in Google.
4. Use WooCommerce orders, statuses, refunds and stock as the source of truth, not client state. The authenticated profile/address contract is documented separately in `CUSTOMER-PROFILE-CONTRACT.md`; its server implementation is pending. Use consent-gated GA4 and verified server data for reporting. No invented metrics.

## Search and AI readiness
- Ensure public content is crawlable for Googlebot, OpenAI's OAI-SearchBot and PerplexityBot (existing wildcard robots policy allows public pages, blocks `/api/`, and permits crawlers to read noindex private pages). Verify HTTPS 200 and actual host/CDN access for the published crawler IPs. No change to AI training preferences is intended.
- Use accurate product schema with matching price, stock, shipping and seven-day exchange/store-credit policy. Remove fabricated MPN, false price-validity dates, unverified legal address, payment and material claims; no invented ratings. Product schema no longer has the ₹999 boundary mismatch. Add relevant category links from journal articles. Use authentic images and concise facts on product pages. The actual WordPress article text must also be revised to remove unverified guarantees; repository fallback text is improved but is not a write to WordPress.
- Publish useful brand-owned content: care routine for stainless steel jewellery, comparing hoop and huggie sizing (actual product measurements), heavyweight canvas tote size/fit guide, a real gifting guide and transparent shipping/exchanges. Include original product photo examples and actual measurements. No mass-generated city pages or unsupported authority claims.
- Verify Google Search Console indexing and submit the sitemap once the approved release is live. Track AI search referral and Search Console search performance, not fabricated rankings. Consider Google Merchant Center and OpenAI's direct merchant product feed only once the verified live catalogue/price/availability and checkout are accurate. Merchant feed access requires an application and does not guarantee recommendations.

Primary sources:
- OpenAI crawler documentation: https://developers.openai.com/api/docs/bots
- ChatGPT shopping/product-feed access: https://help.openai.com/en/articles/11128490-shopping-with-chatgpt-search
- Perplexity crawlers: https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- Google Search generative AI guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

Being eligible to be discovered does not guarantee ranking or recommendation. Quality, relevance and verified product information are the priorities.
