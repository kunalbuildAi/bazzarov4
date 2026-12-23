import { Category } from "@/lib/types";
import { medusaEnabled, fetchMedusaCategories } from "@/lib/medusa";

export const categories: Category[] = [
  {
    slug: "jewellery",
    name: "Stainless Steel Jewellery",
    description: "Sculptural stainless steel hoop earrings, drops, and huggies with gold-tone finishes.",
    seoTitle: "Stainless Steel Jewellery Online in India | BAZZARO",
    seoDescription: "Shop stainless steel earrings and chunky hoops in India. Explore classic and sculptural gold-tone designs.",
    subCategories: [
      {
        slug: "earrings",
        name: "Stainless Steel Earrings",
        description: "Explore 316L stainless steel earrings in gold-tone finishes, from chunky hoops and small huggies to statement drops and studs.",
      },
      {
        slug: "hoop-earrings",
        name: "Hoop Earrings",
        description: "Compare gold-tone stainless steel hoop earrings in braided, beaded, geometric and sculptural designs. Check each pair’s dimensions and closure to find a style for your everyday wardrobe.",
      },
      {
        slug: "huggie-earrings",
        name: "Huggie Earrings",
        description: "Discover smaller, close-fitting hoop styles and sculptural gold-tone huggies. Compare the dimensions and closure on each product page before choosing your fit.",
      },
      {
        slug: "drop-earrings",
        name: "Drop Earrings",
        description: "Discover statement drop earrings, from botanical and fan-inspired shapes to sculptural discs and pearl-accented styles. Compare length, material and design on each product page.",
      },
    ],
  },
  {
    slug: "canvas",
    name: "Canvas Tote Bags",
    description:
      "Heavyweight cotton canvas art-print totes in a range of designs and sizes.",
    seoTitle: "Canvas Tote Bags & Printed Cotton Totes in India | BAZZARO",
    seoDescription: "Shop printed cotton canvas tote bags in India. Explore floral, graphic and architectural prints; compare bag dimensions and details for everyday carry.",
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
    seoTitle: "Floral Canvas Tote Bags & Botanical Prints | BAZZARO",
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
    seoDescription: "Shop architectural and studio graphic canvas tote bags at BAZZARO. Explore geometric linework and illustrated designs on cotton canvas.",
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
    seoDescription: "Explore printed canvas tote bags with graphic art, slogan prints and playful illustration on cotton canvas at BAZZARO.",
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
