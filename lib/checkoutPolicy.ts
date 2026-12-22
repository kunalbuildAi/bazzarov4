// BAZZARO confirmed domestic delivery policy. Product prices include GST.
export const FREE_SHIPPING_ABOVE = 999;
export const SHIPPING_FEE = 99;
export const PREPAID_DISCOUNT_PERCENT = 5;

export function checkoutQuote(subtotal: number, hasItems: boolean, method: "cod" | "online" = "cod") {
  if (!Number.isFinite(subtotal) || subtotal < 0) throw new TypeError("Invalid cart subtotal");
  const merchandisePaise = Math.round(subtotal * 100);
  const shippingPaise = hasItems && merchandisePaise <= FREE_SHIPPING_ABOVE * 100 ? SHIPPING_FEE * 100 : 0;
  const discountPaise = method === "online" ? Math.round(merchandisePaise * PREPAID_DISCOUNT_PERCENT / 100) : 0;
  return {
    subtotal: merchandisePaise / 100,
    shippingCost: shippingPaise / 100,
    discount: discountPaise / 100,
    total: (merchandisePaise + shippingPaise - discountPaise) / 100,
  };
}

export type OrderReview =
  | { kind: "confirmed"; id: string; total: number }
  | { kind: "unconfirmed"; message: string }
  | { kind: "review"; id: string; message: string };

// The order API, not a locally generated reference, is the authority.
// Never automatically retry an ambiguous write, including a timeout.
export function reviewCodOrder(result: unknown, expectedTotal: number): OrderReview {
  if (!result || typeof result !== "object") {
    return { kind: "unconfirmed", message: "We could not confirm your order. Your bag is still saved. Please contact support before trying again." };
  }
  const record = result as Record<string, unknown>;
  const id = typeof record.id === "string" || typeof record.id === "number" ? String(record.id).trim() : "";
  const number = typeof record.orderNumber === "string" || typeof record.orderNumber === "number"
    ? String(record.orderNumber).trim() : "";
  if (!id) {
    return { kind: "unconfirmed", message: "We could not confirm your order. Your bag is still saved. Please contact support before trying again." };
  }
  const reference = number ? "BAZ-#" + number : id;
  const total = typeof record.total === "number" || (typeof record.total === "string" && /^\d+(?:\.\d{1,2})?$/.test(record.total))
    ? Number(record.total) : NaN;
  const validCurrency = record.currency === undefined || record.currency === "INR";
  const validStatus = ["processing", "on-hold", "completed"].includes(String(record.status).toLowerCase());
  if (!Number.isFinite(total) || total <= 0 || !validCurrency || !validStatus ||
      Math.round(total * 100) !== Math.round(expectedTotal * 100)) {
    return { kind: "review", id: reference, message: "We received an order reference, but could not verify its total or status. Please contact support with reference " + reference + " before trying again." };
  }
  return { kind: "confirmed", id: reference, total };
}
