import type { Guide, Product } from "@/lib/types";
import { validatedPublishedGuides } from "./guideSync";
import { configuredOracleOrigin, readCandidateOrders, type CandidateOrder } from "./oracleCheckout";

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

// Never fetch customer history from an email/phone-only public endpoint.
// The actual hosted v2 API must verify the Firebase ID token and enforce
// order ownership on the server. A missing integration is unavailable, not zero orders.
export async function fetchWordPressOrders(expectedUid:string): Promise<CandidateOrder[] | null> {
  if (typeof window === "undefined" || window.location.protocol !== "https:" || !expectedUid) return null;
  const origin=configuredOracleOrigin();
  if (!origin) return null;
  try {
    const {getFirebaseAuth}=await import("@/lib/firebase");
    const auth=getFirebaseAuth(),user=auth?.currentUser;
    if (!user?.phoneNumber||user.uid!==expectedUid) return null;
    const token=await user.getIdToken();
    if(auth?.currentUser?.uid!==expectedUid)return null;
    const orders=await readCandidateOrders({origin,stageReady:true,uid:expectedUid,token});
    return auth?.currentUser?.uid===expectedUid?orders:null;
  }catch{return null;}
}
