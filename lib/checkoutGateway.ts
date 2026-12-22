// Razorpay is handled by WooCommerce's official hosted payment gateway.
// The website must not accept card numbers, CVV or unverified payment status.
// Only enable this path after the separately hosted checkout service is configured
// and has passed end-to-end tests; a missing/untrusted service fails closed.
export function validateHostedPayment(
  result: unknown,
  allowedOrigin: string,
  expectedTotal: number,
): { url: string; orderId: string } | null {
  if (!result || typeof result !== "object") return null;
  const r = result as Record<string, unknown>;
  if (r.status !== "pending_payment" || r.currency !== "INR" ||
      typeof r.orderId !== "string" || !r.orderId.trim() ||
      typeof r.total !== "number" || !Number.isFinite(r.total) ||
      Math.round(r.total * 100) !== Math.round(expectedTotal * 100) ||
      typeof r.paymentUrl !== "string") return null;
  try {
    const origin = new URL(allowedOrigin);
    const url = new URL(r.paymentUrl);
    if (origin.protocol !== "https:" || url.protocol !== "https:" ||
        origin.origin !== url.origin || url.username || url.password ||
        !/\/checkout\/order-pay\/\d+\/?$/.test(url.pathname) ||
        url.searchParams.get("pay_for_order") !== "true" ||
        !url.searchParams.get("key")) return null;
    return { url: url.href, orderId: r.orderId };
  } catch {
    return null;
  }
}

export function trustedHttpsOrigin(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) return null;
    return url.origin;
  } catch { return null; }
}

export type CommerceCapability = { origin: string; cod: boolean; razorpayOrigin: string | null };

// Order details must never traverse the existing plain-HTTP Vercel proxy.
export async function checkCommerceCheckout(): Promise<CommerceCapability | null> {
  const origin = trustedHttpsOrigin(import.meta.env?.PUBLIC_COMMERCE_ORDER_ORIGIN);
  const paymentOrigin = trustedHttpsOrigin(import.meta.env?.PUBLIC_RAZORPAY_CHECKOUT_ORIGIN);
  if (!origin || typeof window === "undefined" || window.location.protocol !== "https:") return null;
  try {
    const res = await fetch(origin + "/wp-json/bazzaro/v2/checkout-capabilities", {cache:"no-store", redirect:"error", signal: AbortSignal.timeout(15000)});
    if (!res.ok) return null;
    const capability = await res.json();
    return {origin, cod: capability?.cod === true, razorpayOrigin: capability?.razorpay === true && paymentOrigin && capability?.paymentOrigin === paymentOrigin ? paymentOrigin : null};
  } catch { return null; }
}

export async function beginHostedCheckout(data: object, apiOrigin: string, allowedOrigin: string, expectedTotal: number) {
  const origin = trustedHttpsOrigin(apiOrigin);
  if (!origin) throw new Error("Secure order service is not configured");
  const res = await fetch(origin + "/wp-json/bazzaro/v2/checkout", {
    method:"POST", redirect:"error", signal: AbortSignal.timeout(15000),
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Order could not be confirmed");
  return validateHostedPayment(await res.json(), allowedOrigin, expectedTotal);
}
