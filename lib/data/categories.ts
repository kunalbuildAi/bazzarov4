import { Category } from "@/lib/types";
import { medusaEnabled, fetchMedusaCategories } from "@/lib/medusa";

export const categories: Category[] = [
  {
    slug: "jewellery",
    name: "Fine Jewellery",
    description: "Handcrafted 316L stainless steel plated stainless steel hoop earrings, sculpted drops, and huggies. 100% waterproof, hypoallergenic, and anti-tarnish.",
    seoTitle: "Anti-Tarnish Stainless Steel Jewellery & Earrings | BAZZARO",
    seoDescription: "Shop waterproof 316L stainless steel earrings and chunky hoops plated in 316L stainless steel. 100% hypoallergenic, sweatproof, and anti-tarnish in India.",
    subCategories: [
      {
        slug: "earrings",
        name: "Earrings & Hoops",
        description: "Waterproof 316L stainless steel plated 316L stainless steel chunky hoops, sculpted drops, and huggies.",
      },
    ],
  },
  {
    slug: "canvas",
    name: "Canvas Totes",
    description:
      "100% heavyweight cotton canvas art-print totes at ₹600 — durable, spacious, and screen-printed by BAZZARO.",
    seoTitle: "Aesthetic Canvas Tote Bags Online India (₹600) | BAZZARO",
    seoDescription: "Shop 100% heavyweight cotton canvas tote bags at BAZZARO for ₹600. Durable aesthetic prints, reinforced stitching, spacious 38x40cm volume, and fast shipping.",
    subCategories: [
      {
        slug: "everyday",
        name: "Everyday Carry",
        description: "Our signature 38 × 40 cm canvas tote, sized for daily utility.",
      },
    ],
  },
  {
    slug: "botanical-floral",
    name: "Botanical & Floral",
    description:
      "Vintage botanical studies, rose illustrations, and loose wildflower meadows printed on cream canvas for ₹600.",
    seoTitle: "Vintage Botanical & Floral Canvas Totes (₹600) | BAZZARO",
    seoDescription: "Shop aesthetic vintage floral and botanical canvas tote bags for ₹600 at BAZZARO. Featuring vintage roses, blush blooms, and wildflowers on natural cotton.",
    subCategories: [
      {
        slug: "everyday",
        name: "Everyday Floral",
        description: "Botanical prints for your daily market, studio, and cafe runs.",
      },
    ],
  },
  {
    slug: "anime-manga",
    name: "Anime & Manga",
    description:
      "Bold anime linework and dynamic manga storyboard panels on heavy cream canvas for ₹600.",
    seoTitle: "Anime & Manga Canvas Tote Bags India (₹600) | BAZZARO",
    seoDescription: "Discover collectible anime and manga aesthetic canvas totes for ₹600 at BAZZARO. Bold Japanese art prints on durable cotton canvas with fast pan-India delivery.",
    subCategories: [
      {
        slug: "everyday",
        name: "Everyday Anime",
        description: "Collectible illustrated canvas totes for everyday statement carry.",
      },
    ],
  },
  {
    slug: "graphic-prints",
    name: "Graphic & Art",
    description:
      "Whimsical penguins, mindful statements, wizarding iconography, and artist sketchbook prints for ₹600.",
    seoTitle: "Graphic Print & Slogan Canvas Totes (₹600) | BAZZARO",
    seoDescription: "Explore graphic art and slogan canvas totes for ₹600 at BAZZARO. Slogan prints, penguin parade, and sketchbook art on heavy cotton canvas with fast shipping.",
    subCategories: [
      {
        slug: "everyday",
        name: "Everyday Graphic",
        description: "Charming conversation-starters and feel-good everyday carries.",
      },
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getSubCategory(categorySlug: string, subCategorySlug: string) {
  const category = getCategory(categorySlug);
  return category?.subCategories.find((s) => s.slug === subCategorySlug);
}

export async function getCategoriesAsync(): Promise<Category[]> {
  if (!medusaEnabled) return categories;
  const remote = await fetchMedusaCategories();
  return remote.length ? remote : categories;
}

export async function getCategoryAsync(slug: string): Promise<Category | undefined> {
  const list = await getCategoriesAsync();
  return list.find((c) => c.slug === slug);
}
