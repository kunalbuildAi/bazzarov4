import { NextResponse } from "next/server";
import { getProductsAsync } from "@/lib/data/products";
import { productImage } from "@/lib/images";

export const runtime = "nodejs";

const MAX = 6;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = (url.searchParams.get("q") ?? "").trim();
  if (!q) {
    return NextResponse.json({ ok: true, q, items: [] });
  }

  const products = await getProductsAsync();
  const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = products
    .filter((p) => {
      const haystack = [
        p.name,
        p.description,
        p.categorySlug,
        p.subCategorySlug,
        p.brandSlug,
        ...p.colors,
      ]
        .join(" ")
        .toLowerCase();
      return tokens.every((t) => haystack.includes(t));
    })
    .slice(0, MAX)
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      price: p.price,
      currency: p.currency,
      categorySlug: p.categorySlug,
      isSale: Boolean(p.isSale),
      imageSrc: productImage(p.slug),
    }));

  return NextResponse.json({ ok: true, q, items: matches });
}
