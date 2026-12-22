import { Category } from "@/lib/types";
import { medusaEnabled, fetchMedusaCategories } from "@/lib/medusa";

export const categories: Category[] = [
  {
    slug: "jewellery",
    name: "Fine Jewellery",
    description: "Sculptural stainless steel hoop earrings, drops, and huggies with gold-tone finishes.",
    seoTitle: "Anti-Tarnish Stainless Steel Jewellery & Earrings | BAZZARO",
    seoDescription: "Shop stainless steel earrings and chunky hoops in India. Explore classic and sculptural gold-tone designs.",
    subCategories: [
      {
        slug: "earrings",
        name: "Earrings & Hoops",
        description: "Waterproof Surgical 316L Stainless Steel chunky hoops, sculpted drops, and huggies.",
      },
    ],
  },
  {
    slug: "canvas",
    name: "Canvas Totes",
    description:
      "Heavyweight cotton canvas art-print totes in a range of designs and sizes.",
    seoTitle: "BAZZARO Canvas Art Tote Bags | Everyday Carry",
    seoDescription: "Shop BAZZARO heavyweight canvas art-print tote bags. Compare dimensions, prints and details before choosing your everyday carry.",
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
      "Vintage botanical studies, rose illustrations, and loose wildflower meadows printed on cream canvas.",
    seoTitle: "Vintage Botanical & Floral Canvas Totes | BAZZARO",
    seoDescription: "Shop aesthetic vintage floral and botanical canvas tote bags at BAZZARO. Featuring vintage roses, blush blooms, and wildflowers on natural cotton.",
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
    name: "Architectural & Studio",
    description:
      "Minimalist architectural studies and graphic storyboard panels on heavy unbleached cream cotton canvas.",
    seoTitle: "Architectural & Studio Canvas Tote Bags | BAZZARO",
    seoDescription: "Shop architectural and studio graphic canvas totes at BAZZARO. Bold geometric linework on durable 100% cotton canvas with fast pan-India delivery.",
    subCategories: [
      {
        slug: "everyday",
        name: "Studio Editions",
        description: "Archival illustrated canvas totes for everyday statement carry.",
      },
    ],
  },
  {
    slug: "graphic-prints",
    name: "Graphic & Art",
    description:
      "Whimsical penguins, mindful statements, wizarding iconography, and artist sketchbook prints.",
    seoTitle: "Graphic Print & Slogan Canvas Totes | BAZZARO",
    seoDescription: "Explore graphic art and slogan canvas totes at BAZZARO. Slogan prints, penguin parade, and sketchbook art on heavy cotton canvas with fast shipping.",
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
