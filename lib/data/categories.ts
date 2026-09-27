import { Category } from "@/lib/types";
import { medusaEnabled, fetchMedusaCategories } from "@/lib/medusa";

export const categories: Category[] = [
  {
    slug: "canvas",
    name: "Canvas Totes",
    description:
      "100% heavyweight cotton canvas art-print totes at ₹600 — durable, spacious, and screen-printed by BAZZARO Studio.",
    seoTitle: "Canvas Tote Bags (₹600) | BAZZARO Studio",
    seoDescription:
      "Shop 100% heavyweight cotton canvas tote bags at BAZZARO for ₹600. Reinforced construction, spacious 38x40cm volume, and fade-resistant art prints.",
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
    seoTitle: "Botanical & Floral Canvas Totes (₹600) | BAZZARO",
    seoDescription:
      "Discover botanical and floral canvas tote bags for ₹600 at BAZZARO. Featuring vintage roses, blush blooms, and wildflowers on natural cotton.",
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
    seoTitle: "Anime & Manga Canvas Totes (₹600) | BAZZARO",
    seoDescription:
      "Shop anime and manga illustration canvas totes for ₹600 at BAZZARO. Bold Japanese art prints on durable cotton canvas.",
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
    seoTitle: "Graphic & Illustrated Canvas Totes (₹600) | BAZZARO",
    seoDescription:
      "Explore graphic and illustrated canvas totes for ₹600 at BAZZARO. Slogan prints, penguin parade, and sketchbook art on heavy cotton.",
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
