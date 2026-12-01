import type { Guide, Product } from "@/lib/types";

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
    const res = await fetch(url, init);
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
  if (!data?.guides || !Array.isArray(data.guides)) return [];
  return data.guides;
}

export interface WordPressOrderInput {
  email: string;
  name: string;
  phone?: string;
  address: string;
  city: string;
  postcode: string;
  paymentMethod: "online" | "cod";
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
}

export async function createWordPressOrder(
  params: WordPressOrderInput
): Promise<WordPressOrderResult | null> {
  return wpFetch<WordPressOrderResult>("/wp-json/bazzaro/v1/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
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

export async function fetchWordPressOrders(
  email?: string,
  phone?: string
): Promise<WordPressOrderRecord[]> {
  if (!email && !phone) return [];
  const params = new URLSearchParams();
  if (email) params.set("email", email);
  if (phone) params.set("phone", phone);
  const data = await wpFetch<{ orders?: WordPressOrderRecord[] }>(
    `/wp-json/bazzaro/v1/orders?${params.toString()}`
  );
  return Array.isArray(data?.orders) ? data.orders : [];
}
