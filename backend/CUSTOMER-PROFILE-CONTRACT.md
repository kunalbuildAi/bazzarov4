# WordPress customer profile contract — frontend implemented, backend pending

This contract is proposed for isolated WordPress/WooCommerce staging. It is not a deployed WP plugin, an active customer account system, or proof of account persistence. Keep PUBLIC_ORACLE_V2_ORIGIN blank and PUBLIC_ORACLE_V2_STAGE_READY=false until the server contract, authenticated customer mapping and staging acceptance tests pass. Existing Firebase phone OTP is separate identity infrastructure, not proof of WooCommerce account creation.

## Identity and account creation

Use the existing verified Firebase mobile identity. The server must verify the Firebase ID token with supported official tooling, including project, issuer/audience, signing key, validity and verified uid/phone; enforce current account validity and map that immutable identity to exactly one WP/Woo customer ID. Do not trust user-entered phone, email, or arbitrary customer ID for authorization or silent account linking. Inspect existing mappings and backups first; collision and migration require explicit ownership reconciliation. No automatic migration of older, unauthenticated browser-local profile or address records.

Implement a separately authenticated and idempotent account/session provisioning step (e.g. a supported POST customer/session route). The explicit frontend OTP success can call the candidate POST customer/session (no body, Bearer) only under the stage gate; restored sessions are read-only. This frontend does not treat OTP confirmation as account creation. The authenticated profile GET must be read-only and return an error when the customer mapping/account is unavailable; do not create or merge an account from a GET request. WordPress is authoritative for profile and addresses; Firebase is for authentication.

## Proposed HTTPS endpoint

Use GET/PATCH `/wp-json/bazzaro/v2/customer/profile` on a trusted bare HTTPS origin. The browser sends a fresh current Firebase ID token as an Authorization Bearer header, never a query parameter or custom storage. Requests disallow redirects and credential cookies, use no-store, have a timeout and do not send any customer selector. The server must authenticate and authorize every request, restrict allowed origins, enforce validation/rate limits, and use private no-store response headers. Never log tokens, names, phone numbers or addresses. Client-side response checks are defense in depth, not a substitute for server enforcement.

GET and successful PATCH return **only** this verified profile projection (synthetic example):

```json
{
  "profile": {
    "uid": "synthetic-test-uid",
    "phone": "+919876543210",
    "revision": "revision-1",
    "fullName": "Synthetic Customer",
    "email": "fixture@example.invalid",
    "memberSince": "2026-12-23",
    "addresses": [{
      "id": "synthetic-address-id",
      "fullName": "Synthetic Recipient",
      "phone": "+919876543210",
      "addressLine1": "Synthetic Street",
      "addressLine2": "",
      "city": "Delhi",
      "state": "Delhi",
      "postalCode": "110001",
      "isDefault": true
    }]
  }
}
```

An empty account profile uses empty fullName/email/memberSince strings and an empty addresses array. Phone is canonical India +91 mobile format; delivery contact can be a different valid Indian mobile. Address IDs are opaque and unique, at most one default; revisions are opaque 1–128 characters from [A-Za-z0-9_.:-]. Use established server-side optimistic concurrency (atomic revision compare and update) and a new revision when a persisted mutation succeeds. Server reads back actual saved data after the write. Reject stale versions with 409, invalid input with 400, missing/invalid/incorrect identity with 401/403. Never expose another customer's IDs/addresses.

PATCH body is a fixed revision plus one allowlisted operation:
- `{"revision":"revision-1","change":{"type":"set-name","fullName":"Synthetic Customer"}}`
- `{"revision":"revision-1","change":{"type":"add-address","address":{...}}}` where address has the same fields as the example except id, which is assigned by the server.
- `{"revision":"revision-1","change":{"type":"delete-address","id":"synthetic-address-id"}}`
- `{"revision":"revision-1","change":{"type":"set-default-address","id":"synthetic-address-id"}}`

Server never accepts account ID, uid, role, verified phone/email changes, orders or payment fields in mutation. Email/name distinction: name is editable once mapped; account email is displayed read-only, not claimed as verified login authority. Changing account phone/email requires a separate verified identity workflow. Verify response UID and canonical phone against current Firebase identity; validate allowed profile shape, lengths, address IDs, contact formats and positive six-digit pincode. The frontend requires a new revision and response that actually acknowledges the requested mutation. Any ambiguous write/HTTP error/invalid response discards stale state; user must refresh before retry. Do not automatically resubmit.

No custom profile/address PII is written to browser localStorage; prior unverified local profile storage is removed on subscription/identity change/logout, not silently uploaded. The profile is in memory only, guarded against stale async results by UID/phone and generation. Cross-device data must be retrieved from WordPress; when API/identity is not available the UI says saved details unavailable and editing is disabled. Checkout is paused and does not collect delivery fields until verified ordering is ready.

## Orders and checkout

Order history uses the isolated Oracle v2 stage gate, GET /orders and server-side ownership checks. Frontend binds reads/results to current Firebase uid and validates candidate order projection including explicit pending, on-hold, failed, refunded and cancelled states. Unknown status fails closed.

Checkout UI is now fully paused, not an unlinked guest checkout. No order ownership is inferred from phone/email, and no claim of synced customer orders is made. See ORACLE-V2-STAGING.md for the candidate write adapter and required product-ID/quote guards. Do not enable customer-linked checkout until staging server verifies bearer identity, maps the Woo customer, implements durable order/stock idempotency and tests guest isolation. The legacy payment network route is retired; no active payment write is available.

## Staging acceptance gates

1. Two authorized synthetic test identities, valid Firebase OTP only. Provision one Woo customer each idempotently; reject wrong-project, wrong-audience, expired/revoked and invalid tokens. No live account tests.
2. Save synthetic full name and delivery address. Verify server readback and new revision; reload, sign out and sign back in using another clean browser; same mapped account retrieves only its own persisted data. Test malformed input, conflicting revision, concurrent save, failed/timeout write, identity switch during read/save, default/delete and no automatic retry. Verify no browser local profile PII, URL leakage or token/log disclosure.
3. Seed synthetic Woo orders for A/B; validate per-user order isolation and all documented statuses. Unknown/unmapped history is unavailable, not zero orders. Verify no redirects, private cache headers and ownership.
4. Keep checkout closed until separately agreed capabilities, staged Razorpay test mode and COD contract pass. Verify authenticated association and guest isolation, stock/price, ₹99 shipping boundary, prepaid 5%, durable order creation/idempotency, payment capture, rejected/failed/cancelled/pending cases, duplicate webhooks and rollback. No real payment.
5. Verify staging WordPress guide publish/revise/unpublish followed by Vercel preview rebuild and canonical/sitemap/feed. Run storefront mobile and desktop interaction, accessibility and performance checks with actual metrics before release.

## Verified locally versus unresolved

Automated mocks cover origin allowlist, identity binding, address/schema checks, field allowlisting, request path/auth/cache/redirect controls, real mutation acknowledgement and unknown order status. These are frontend contract checks only. No live backend requests, signup, orders, account writes, real payments or deployment executed. Actual WP route implementation, authorization, profile/session provisioning, per-user order link and cross-device persistence remain blocked pending secure separate staging access.
