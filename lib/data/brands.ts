import { Brand } from "@/lib/types";
import { medusaEnabled, fetchMedusaBrands } from "@/lib/medusa";

export const brands: Brand[] = [
  {
    slug: "bazzaro-studio",
    name: "BAZZARO Maison",
    tagline: "Beyond Ordinary. Wearable sculpture & archival carry.",
    description:
      "The flagship atelier line — spanning lost-wax cast 18K gold vermeil joaillerie, sculptural signet talismans, and heavyweight 18oz organic duck canvas carry.",
  },
  {
    slug: "bazzaro-joaillerie",
    name: "BAZZARO Joaillerie",
    tagline: "Liquid 18K vermeil on solid 925 recycled silver.",
    description:
      "Hand-sculpted in Paris and Jaipur. Molten chunky hoops, tactile sun medallions, and baroque pearl drops designed to command attention.",
  },
  {
    slug: "bazzaro-archival",
    name: "BAZZARO Archival Carry",
    tagline: "18oz unbleached organic canvas & solid brass hardware.",
    description:
      "An architectural silhouette engineered with box-cross saddle stitching, interior laptop protection, and zero planned obsolescence.",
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
