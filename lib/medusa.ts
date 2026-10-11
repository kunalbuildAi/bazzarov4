import type { Product, Collection, Category, Brand } from "@/lib/types";

/**
 * Medusa storefront client (v2 store API).
 *
 * Reads products/collections/categories/brands from a Medusa backend when
 * NEXT_PUBLIC_MEDUSA_BACKEND_URL + NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY are set.
 * When unset, callers fall back to the static lib/data/* modules, so the
 * storefront keeps working with no backend configured.
 */

const BACKEND_URL =
  typeof process !== "undefined" && process?.env
    ? process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL
    : undefined;
const PUBLISHABLE_KEY =
  typeof process !== "undefined" && process?.env
    ? process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY
    : undefined;

/** True when a Medusa backend is configured. */
export const medusaEnabled = Boolean(BACKEND_URL && PUBLISHABLE_KEY);

async function medusaGet<T>(path: string): Promise<T | null> {
  if (!medusaEnabled) return null;
  try {
    const url = new URL(path, BACKEND_URL);
    const fetchOptions: RequestInit = {
      headers: { "x-publishable-api-key": PUBLISHABLE_KEY! },
    };
    if (typeof window === "undefined") {
      (fetchOptions as Record<string, unknown>).next = { revalidate: 60 };
    }
    const res = await fetch(url.toString(), fetchOptions);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null; // backend down → fall back to static
  }
}

async function medusaPost<T>(path: string, body: unknown): Promise<T | null> {
  if (!medusaEnabled) return null;
  try {
    const url = new URL(path, BACKEND_URL);
    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-publishable-api-key": PUBLISHABLE_KEY!,
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/* ---------- raw Medusa payload types ---------- */

interface MedusaCalculatedPrice {
  calculated_amount: number;
  currency_code: string;
  original_amount: number;
}

interface MedusaVariant {
  id: string;
  title: string;
  calculated_price?: MedusaCalculatedPrice;
  options?: { Color?: string };
}

interface MedusaProduct {
  id: string;
  title: string;
  handle: string;
  description: string | null;
  status: string;
  metadata: Record<string, unknown> | null;
  variants: MedusaVariant[];
  categories: { handle: string }[];
  type?: { value: string } | null;
  collection?: { handle: string } | null;
}

interface MedusaCollection {
  id: string;
  title: string;
  handle: string;
  metadata: Record<string, unknown> | null;
  products?: { handle: string }[];
}

interface MedusaCategory {
  id: string;
  name: string;
  handle: string;
  description: string | null;
  parent_category_id: string | null;
  category_children?: MedusaCategory[];
}

interface MedusaProductType {
  id: string;
  value: string;
}

interface MedusaRegion {
  id: string;
  name: string;
  currency_code: string;
  countries: string[];
}

/* ---------- helpers ---------- */

let cachedUSRegionId: string | null = null;

async function getUSRegionId(): Promise<string | null> {
  if (cachedUSRegionId) return cachedUSRegionId;
  const data = await medusaGet<{ regions: MedusaRegion[] }>("/store/regions");
  if (!data) return null;
  const us = data.regions.find((r) => r.currency_code === "inr");
  if (us) cachedUSRegionId = us.id;
  return us?.id ?? null;
}

function priceFor(product: MedusaProduct): { amount: number; compareAt?: number } {
  const variant = product.variants?.[0];
  const calc = variant?.calculated_price;
  if (!calc) return { amount: 0 };
  return {
    amount: calc.calculated_amount / 100,
    compareAt: product.metadata?.compareAtPrice ? Number(product.metadata.compareAtPrice) / 100 : undefined,
  };
}

function toProduct(p: MedusaProduct): Product | null {
  const handle = p.handle || p.id;
  const price = priceFor(p);
  const colors =
    p.variants?.map((v) => v.title).filter(Boolean) || [];
  const details = Array.isArray(p.metadata?.details)
    ? (p.metadata.details as string[])
    : [];
  const categorySlug = p.categories?.[0]?.handle ?? "";
  const parent =
    p.categories?.[1]?.handle ?? p.categories?.[0]?.handle ?? "";
  // Medusa category model: material (parent) > size (child).
  const subCategorySlug = p.categories?.length ? parent : "";
  return {
    slug: handle,
    name: p.title,
    price: price.amount,
    compareAtPrice: price.compareAt ? price.compareAt / 100 : undefined,
    currency: "INR",
    categorySlug: categorySlug,
    subCategorySlug,
    brandSlug: (p.type?.value ?? "").toLowerCase().replace(/\s+/g, "-"),
    description: p.description ?? "",
    details,
    sizes: ["One Size"],
    colors,
    imageTone: "cream",
  };
}

function toCollection(c: MedusaCollection): Collection | null {
  const products = c.products?.map((p) => p.handle).filter(Boolean) ?? [];
  return {
    slug: c.handle,
    name: c.title,
    description: (c.metadata?.description as string) ?? "",
    seoDescription: (c.metadata?.seoDescription as string) ?? "",
    productSlugs: products,
  };
}

/* ---------- exported fetchers ---------- */

export async function fetchMedusaProducts(): Promise<Product[]> {
  const regionId = await getUSRegionId();
  const regionParam = regionId ? `region_id=${regionId}&` : "";
  const data = await medusaGet<{ products: MedusaProduct[] }>(
    `/store/products?${regionParam}fields=handle,variants.calculated_price,categories.handle,type.value,options`
  );
  if (!data) return [];
  return data.products.map(toProduct).filter((p): p is Product => p !== null);
}

export async function fetchMedusaCollections(): Promise<Collection[]> {
  const data = await medusaGet<{ collections: MedusaCollection[] }>("/store/collections?fields=id,title,handle,metadata,products.handle");
  if (!data) return [];
  return data.collections.map(toCollection).filter((c): c is Collection => c !== null);
}

export async function fetchMedusaCategories(): Promise<Category[]> {
  const data = await medusaGet<{ product_categories: MedusaCategory[] }>("/store/product-categories?include_descendants_tree=true");
  if (!data) return [];
  return (data.product_categories ?? [])
    .filter((c) => !c.parent_category_id)
    .map((c) => ({
      slug: c.handle,
      name: c.name,
      description: c.description ?? "",
      seoTitle: c.name,
      seoDescription: c.description ?? "",
      subCategories: (c.category_children ?? []).map((ch) => ({
        slug: ch.handle,
        name: ch.name,
        description: ch.description ?? "",
      })),
    }));
}

export async function fetchMedusaBrands(): Promise<Brand[]> {
  const data = await medusaGet<{ product_types: MedusaProductType[] }>("/store/product-types");
  if (!data) return [];
  return data.product_types.map((t) => ({
    slug: t.value.toLowerCase().replace(/\s+/g, "-"),
    name: t.value,
    tagline: "",
    description: "",
  }));
}

export interface CreateOrderParams {
  email: string;
  name: string;
  address: string;
  city: string;
  postcode: string;
  phone?: string;
  paymentMethod: "online" | "cod";
  items: Array<{
    productSlug: string;
    qty: number;
    color?: string;
    size?: string;
  }>;
}

export async function createMedusaOrder(
  params: CreateOrderParams
): Promise<{ id: string; displayId?: number } | null> {
  if (!medusaEnabled) return null;
  try {
    const regionId = await getUSRegionId();
    if (!regionId) return null;

    // 1. Create cart
    const cartRes = await medusaPost<{ cart: { id: string } }>("/store/carts", {
      region_id: regionId,
    });
    if (!cartRes?.cart?.id) return null;
    const cartId = cartRes.cart.id;

    // 2. Add line items by resolving product variants
    for (const item of params.items) {
      const prodRes = await medusaGet<{ products: Array<{ id: string; variants?: Array<{ id: string }> }> }>(
        `/store/products?handle=${item.productSlug}&fields=id,variants.id`
      );
      const variantId = prodRes?.products?.[0]?.variants?.[0]?.id;
      if (variantId) {
        await medusaPost(`/store/carts/${cartId}/line-items`, {
          variant_id: variantId,
          quantity: item.qty || 1,
        });
      }
    }

    // 3. Set shipping address & email
    const nameParts = (params.name || "").trim().split(/\s+/);
    const firstName = nameParts[0] || "Customer";
    const lastName = nameParts.slice(1).join(" ") || "Shopper";

    await medusaPost(`/store/carts/${cartId}`, {
      email: params.email,
      shipping_address: {
        first_name: firstName,
        last_name: lastName,
        address_1: params.address,
        city: params.city,
        postal_code: params.postcode,
        country_code: "in",
        phone: params.phone || "9999999999",
      },
    });

    // 4. Select shipping option
    const shipOpts = await medusaGet<{ shipping_options: Array<{ id: string; name: string }> }>(
      `/store/shipping-options?cart_id=${cartId}`
    );
    const selectedOption = shipOpts?.shipping_options?.[0]?.id;
    if (selectedOption) {
      await medusaPost(`/store/carts/${cartId}/shipping-methods`, {
        option_id: selectedOption,
      });
    }

    // 5. Payment session
    const payColRes = await medusaPost<{ payment_collection: { id: string } }>(
      "/store/payment-collections",
      { cart_id: cartId }
    );
    if (payColRes?.payment_collection?.id) {
      await medusaPost(
        `/store/payment-collections/${payColRes.payment_collection.id}/payment-sessions`,
        { provider_id: "pp_system_default" }
      );
    }

    // 6. Complete cart to create order
    const compRes = await medusaPost<{
      type: string;
      order?: { id: string; display_id: number };
    }>(`/store/carts/${cartId}/complete`, {});

    if (compRes?.order?.id) {
      return {
        id: compRes.order.id,
        displayId: compRes.order.display_id,
      };
    }
    return null;
  } catch (err) {
    console.error("Failed to create Medusa order:", err);
    return null;
  }
}

