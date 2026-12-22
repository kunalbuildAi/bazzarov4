import type { Guide, Product } from "@/lib/types";
import { trustedHttpsOrigin } from "./checkoutGateway";
import { validatedPublishedGuides } from "./guideSync";

const DEFAULT_WP_URL = "http://137.23.36.156";

const ENV_WP_URL =
  (typeof import.meta !== "undefined" &&
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.PUBLIC_WORDPRESS_URL) ||
  (typeof process !== "undefined" && process?.env
    ? process.env.PUBLIC_WORDPRESS_URL || process.env.WORDPRESS_URL
    : undefined);

function resolveWordPressBase(): string {
  const configured = (ENV_WP_URL || DEFAULT_WP_URL).replace(/\/+$/, "");
  if (typeof window !== "undefined") {
    // On HTTPS production (bazzaro.in), use same-origin /wp-json/* via Vercel rewrite
    // to avoid browser Mixed Content blocks against http://137.23.36.156.
    if (window.location.protocol === "https:" && !configured.startsWith("https://")) {
      return "";
    }
  }
  return configured;
}

export const wordpressUrl = ENV_WP_URL ? ENV_WP_URL.replace(/\/+$/, "") : DEFAULT_WP_URL;
export const wordpressEnabled = true;

async function wpFetch<T>(path: string, init?: RequestInit): Promise<T | null> {
  try {
    const base = resolveWordPressBase();
    const resolvedPath =
      base === "" && path.startsWith("/wp-json/")
        ? `/api/commerce/${path.slice("/wp-json/".length)}`
        : path;
    const url = `${base}${resolvedPath}`;
    const res = await fetch(url, { ...init, signal: init?.signal ?? AbortSignal.timeout(15000) });
    if (!res.ok) return null;
    const text = (await res.text()).trim().replace(/^\uFEFF/, "");
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

export async function fetchWordPressProducts(): Promise<Product[]> {
  const data = await wpFetch<{ products?: Product[] }>("/wp-json/bazzaro/v1/products");
  if (!data?.products || !Array.isArray(data.products)) return [];
  return data.products;
}

export async function fetchWordPressGuides(): Promise<Guide[]> {
  const data = await wpFetch<{ guides?: Guide[] }>("/wp-json/bazzaro/v1/guides");
  return validatedPublishedGuides(data?.guides) ?? [];
}

export interface WordPressOrderInput {
  email: string;
  name: string;
  phone?: string;
  address: string;
  city: string;
  postcode: string;
  paymentMethod: "online" | "cod";
  expectedTotal?: number;
  currency?: "INR";
  clientRequestId?: string;
  items: Array<{
    productSlug: string;
    qty: number;
    color?: string;
    size?: string;
  }>;
}

export interface WordPressOrderResult {
  id: string;
  orderNumber: string;
  status: string;
  total: number;
  currency: "INR";
}

export async function createWordPressOrder(
  params: WordPressOrderInput,
  apiOrigin: string,
): Promise<WordPressOrderResult | null> {
  const origin = trustedHttpsOrigin(apiOrigin);
  if (!origin) return null;
  try {
    const res = await fetch(origin + "/wp-json/bazzaro/v2/orders", {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(15000),
      headers: { "Content-Type": "application/json" }, body: JSON.stringify(params),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
}

export interface WordPressOrderRecord {
  id: string;
  placedAt: string;
  status: "processing" | "shipped" | "delivered";
  total: number;
  currency: "INR";
  paymentMethod?: "online" | "cod";
  items: Array<{
    slug: string;
    name: string;
    price: number;
    currency: "INR";
    qty: number;
  }>;
  eta: string;
}

// Never fetch customer history from an email/phone-only public endpoint.
// The actual hosted v2 API must verify the Firebase ID token and enforce
// order ownership on the server. A missing integration is unavailable, not zero orders.
export async function fetchWordPressOrders(): Promise<WordPressOrderRecord[] | null> {
  if (typeof window === "undefined") return null;
  const raw = import.meta.env?.PUBLIC_CUSTOMER_ORDERS_ORIGIN;
  if (!raw) return null;
  try {
    const origin = new URL(raw);
    if (origin.protocol !== "https:" || origin.username || origin.password || origin.pathname !== "/" || origin.search || origin.hash) return null;
    const { getFirebaseAuth } = await import("@/lib/firebase");
    const user = getFirebaseAuth()?.currentUser;
    if (!user?.phoneNumber) return null;
    const token = await user.getIdToken();
    const response = await fetch(origin.origin + "/wp-json/bazzaro/v2/customer/orders", {
      headers: { Authorization: "Bearer " + token }, cache: "no-store",
    });
    if (!response.ok) return null;
    const data = await response.json();
    return Array.isArray(data?.orders) ? data.orders : null;
  } catch { return null; }
}
