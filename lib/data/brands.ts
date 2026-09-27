import { Brand } from "@/lib/types";
import { medusaEnabled, fetchMedusaBrands } from "@/lib/medusa";

export const brands: Brand[] = [
  {
    slug: "bazzaro-studio",
    name: "BAZZARO Studio",
    tagline: "The in-house art line. One product, done properly.",
    description:
      "Our own studio atelier — focused entirely on the canvas tote bag: heavyweight 100% cotton canvas, reinforced seams, and timeless screen-printed illustrations at direct ₹600 value.",
  },
];

export function getBrand(slug: string) {
  return brands.find((b) => b.slug === slug);
}

export async function getBrandsAsync(): Promise<Brand[]> {
  if (!medusaEnabled) return brands;
  const remote = await fetchMedusaBrands();
  return remote.length ? remote : brands;
}

export async function getBrandAsync(slug: string): Promise<Brand | undefined> {
  const list = await getBrandsAsync();
  return list.find((b) => b.slug === slug);
}
