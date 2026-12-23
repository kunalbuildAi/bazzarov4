# Razorpay production integration handoff

> **Historical contract:** The isolated Oracle v2 candidate differs. Follow [ORACLE-V2-STAGING.md](ORACLE-V2-STAGING.md) for current route shapes and release gates. Active checkout is paused, and no historical checkout-capability, guest or hosted-checkout route is used.
The existing deployed WordPress REST namespace exposes products, guides, and
GET/POST orders. It has **no verified payment-start or payment-verification
endpoint**. The Vercel rewrite also forwards to a plain HTTP IP. Do not process
payment credentials or customer data through an unverified or unencrypted path.

Use the existing WooCommerce store with the official Razorpay plugin
(https://razorpay.com/docs/payments/payment-gateway/ecommerce-plugins/woocommerce/integration-steps).
The checked-in frontend disables both COD and Razorpay until a trusted bare HTTPS
`PUBLIC_COMMERCE_ORDER_ORIGIN` is configured and GET `/wp-json/bazzaro/v2/checkout-capabilities`
reports the appropriate enabled capability. Razorpay also requires
`PUBLIC_RAZORPAY_CHECKOUT_ORIGIN` matching the returned payment origin. The browser
sends order info directly to the trusted HTTPS origin, refusing redirects. The old
Vercel proxy is narrowed to public product and guide reads; no PII goes through it.
Allow only the approved Vercel storefront/preview origins using narrow CORS;
reject untrusted Origins and enforce request validation/rate limits server-side.
The browser never handles payment card/CVC details.
Do not enable until staging tests pass. No key secret goes in browser or git.

## Backend implementation contract (requires actual WordPress plugin source)
1. Install or verify the official Razorpay WooCommerce plugin in **test mode**.
   Require HTTPS to the WordPress server, and update the Vercel commerce rewrite
   to the verified HTTPS backend for public data when available. Customer data must use direct HTTPS on the explicitly configured order origin.
2. GET /wp-json/bazzaro/v2/checkout-capabilities returns
   { "cod": true, "razorpay": true, "paymentOrigin": "https://<actual secure WooCommerce origin>" }
   only if payment gateway is enabled and the backend contract is ready.
3. POST /wp-json/bazzaro/v2/checkout receives validated domestic recipient, item slugs,
   qty, variants, expectedTotal, currency=INR, paymentMethod=online,
   clientRequestId. Resolve canonical product IDs/variants, prices, stock,
   tax-inclusive price treatment, shipping and discount exclusively on server.
   Confirmed merchant policies: free delivery above ₹999; ₹99 otherwise; 5% off
   all prepaid orders; never add included GST once more.
   Check expected total before placing order; return a 409 on price/stock mismatch.
   POST `/wp-json/bazzaro/v2/orders` is the separate COD endpoint; validate the same request totals and persist exactly one confirmed COD order. Return `id`, `orderNumber`, `status`, `total`, and `currency: "INR"`.
4. Enforce durable uniqueness on clientRequestId (idempotent retry), rate limits
   and input validation. Persist exactly one pending WooCommerce order and return
   { "status":"pending_payment", "orderId":"...", "currency":"INR",
     "total":1424.05, "paymentUrl":"<WooCommerce HTTPS get_checkout_payment_url()>" }.
   Use the configured WooCommerce order-pay URL for that existing order;
   allow no arbitrary redirects. Never mark paid from a client callback.
5. WooCommerce/Razorpay must verify signatures/payment amount/currency and captured
   status before fulfilling, using the official plugin and signed webhook. The
   order-pay/thank-you flow must not expose another customer's order or PII.
   Test paid, failed, cancelled, pending, timeout, repeated request/webhook,
   stock mismatch, invalid signature, wrong amount/currency and return flow.
   Storefront cart is retained until a verified same-customer order receipt is
   reconciled; hosted WooCommerce confirmation is authoritative.
6. Verify admin Analytics/Orders against actual WooCommerce database (including
   all states and refunds) and visitor tracking against an authorized analytics
   account. Do not publish hard-coded metrics.

Razorpay Standard Checkout requirements:
https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps

## Customer accounts and order ownership
The legacy store's public v1 order lookup accepts email/phone query parameters.
Do not query this endpoint with customer identity data from the browser.
Remove public unauthenticated access to the v1 lookup on the real backend.
Implement an HTTPS GET /wp-json/bazzaro/v2/customer/orders endpoint that verifies
the Firebase ID token using a trusted server verifier, checks project/issuer/audience
and expiration, maps to the authenticated customer's verified account, and returns
only that customer's authorized orders. Configure PUBLIC_CUSTOMER_ORDERS_ORIGIN
only after testing real ownership and token validation; never log ID tokens.
The UI intentionally displays unavailable history until this secured route exists.
Phone OTP has no local simulation fallback; email sign-in is disabled until
there is a verified server-side email authentication mechanism.

## Visitor / revenue reporting
Optional GA4 consent-gated measurement uses PUBLIC_GA_MEASUREMENT_ID. Use an
authorized property, turn off advertising signals and review enhanced measurement
settings (no personal data, no URL query strings containing order IDs).
Validate page_view, view_item, add_to_cart, begin_checkout and order_submitted.
A COD order-submitted event is not a captured payment; report actual paid revenue
only after server-verified payment or completed COD settlement, unique order ID
deduplication and refunds. Use WooCommerce Analytics as the order authority.
