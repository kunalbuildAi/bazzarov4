import { Collection } from "@/lib/types";
import { medusaEnabled, fetchMedusaCollections } from "@/lib/medusa";

export const collections: Collection[] = [
  {
    slug: "new-in",
    name: "New In",
    description: "The latest studio design canvas totes — updated weekly with new screen-printed editions.",
    seoDescription: "Shop the newest art-print canvas tote bags at BAZZARO Studio for ₹600.",
    productSlugs: ["botanical-blush-tote","rosa-floral-tote","vintage-rose-tote","wildflower-tote","rustic-bloom-tote","penguin-parade-tote","anime-art-tote","manga-scene-tote","hogwarts-white-tote","be-kind-tote","hogwarts-blue-tote","chemistry-nerd-tote","garden-bloom-tote","stay-safe-tote","classic-canvas-mockup-tote","artists-canvas-mockup-tote","we-are-all-won-tote"],
  },
  {
    slug: "best-sellers",
    name: "Best Sellers",
    description: "Our most coveted illustrated canvas totes, loved across thousands of daily carries.",
    seoDescription: "Shop bestselling canvas art tote bags at BAZZARO Studio for ₹600.",
    productSlugs: ["botanical-blush-tote","penguin-parade-tote","anime-art-tote","manga-scene-tote","vintage-rose-tote","be-kind-tote","wildflower-tote","garden-bloom-tote"],
  },
  {
    slug: "everyday-essentials",
    name: "Everyday Essentials",
    description: "Do-it-all heavyweight cotton canvas totes, sized for daily utility and creative living.",
    seoDescription: "Shop everyday canvas totes for ₹600 at BAZZARO.",
    productSlugs: ["botanical-blush-tote","rosa-floral-tote","vintage-rose-tote","wildflower-tote","rustic-bloom-tote","penguin-parade-tote","anime-art-tote","manga-scene-tote","hogwarts-white-tote","be-kind-tote","hogwarts-blue-tote","chemistry-nerd-tote","garden-bloom-tote","stay-safe-tote","classic-canvas-mockup-tote","artists-canvas-mockup-tote","we-are-all-won-tote"],
  },
  {
    slug: "new-arrivals",
    name: "New Arrivals",
    description: "Fresh graphic designs and botanical studies on cream heavyweight canvas.",
    seoDescription: "Explore the latest arrival canvas totes at BAZZARO Studio.",
    productSlugs: ["botanical-blush-tote","rosa-floral-tote","vintage-rose-tote","wildflower-tote","rustic-bloom-tote","penguin-parade-tote","anime-art-tote","manga-scene-tote"],
  },
  {
    slug: "tote-bags",
    name: "Tote Bags",
    description: "Timeless everyday carry across heavyweight cotton duck canvas.",
    seoDescription: "Shop handcrafted canvas tote bags at BAZZARO Studio for ₹600.",
    productSlugs: ["botanical-blush-tote","rosa-floral-tote","vintage-rose-tote","wildflower-tote","rustic-bloom-tote","penguin-parade-tote","anime-art-tote","manga-scene-tote","hogwarts-white-tote","be-kind-tote","hogwarts-blue-tote","chemistry-nerd-tote","garden-bloom-tote","stay-safe-tote","classic-canvas-mockup-tote","artists-canvas-mockup-tote","we-are-all-won-tote"],
  },
  {
    slug: "signature",
    name: "Signature",
    description: "The definitive BAZZARO Studio art totes that define our visual aesthetic.",
    seoDescription: "Shop the Signature canvas tote collection at BAZZARO.",
    productSlugs: ["botanical-blush-tote","vintage-rose-tote","penguin-parade-tote","anime-art-tote","classic-canvas-mockup-tote","we-are-all-won-tote"],
  },
  {
    slug: "minimal-series",
    name: "Minimal Series",
    description: "Pure form and understated monochrome prints on natural ecru canvas.",
    seoDescription: "Shop the Minimal Series canvas tote collection at BAZZARO.",
    productSlugs: ["stay-safe-tote","hogwarts-white-tote","we-are-all-won-tote","classic-canvas-mockup-tote","artists-canvas-mockup-tote"],
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export async function getCollectionsAsync(): Promise<Collection[]> {
  if (!medusaEnabled) return collections;
  const remote = await fetchMedusaCollections();
  return remote.length ? remote : collections;
}

export async function getCollectionAsync(slug: string): Promise<Collection | undefined> {
  const list = await getCollectionsAsync();
  return list.find((c) => c.slug === slug);
}
