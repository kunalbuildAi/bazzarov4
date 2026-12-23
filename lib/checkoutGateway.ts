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

// Retired hosted-checkout contract, retained only for historical validation tests.
export async function beginHostedCheckout(_data:object,_apiOrigin:string,_allowedOrigin:string,_expectedTotal:number):Promise<never>{
  throw new Error("Secure order service unavailable: legacy checkout route retired");
}
