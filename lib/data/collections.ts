import { Collection } from "@/lib/types";
import { getProductsAsync } from "@/lib/data/products";
import { isCataloguePhotoReady } from "@/lib/productPhotos";
import { BUDGET_EARRINGS_SLUG, selectBudgetEarrings } from "@/lib/budgetEarrings";

export const collections: Collection[] = [
  {
    slug: "new-in",
    name: "The SS26 Atelier Drop",
    description: "The latest chapter in waterproof stainless steel jewellery and architectural canvas carry. Fresh lost-wax castings and numbered limited editions.",
    seoDescription: "Explore the newest waterproof stainless steel earrings, chunky hoops, and archival canvas carry releases at BAZZARO. Fresh lost-wax castings and numbered limited editions.",
    productSlugs: [
      "croissant-dome-hoops",
      "goccia-teardrop-hoops",
      "fleur-baroque-pearl-drops",
      "solaris-fan-tassel-drops",
      "helios-sunburst-drops",
      "corda-braided-rope-hoops",
      "riviera-ribbed-huggies",
      "astraea-star-hoops",
    ],
  },
  {
    slug: "solis-joaillerie",
    name: "The Solis Joaillerie Series",
    description: "Sculpted in surgical 316L stainless steel with an anti-tarnish gold-tone finish. Sun talismans, organic contour hoops, and architectural huggies.",
    seoDescription: "Shop the Solis Joaillerie Series in waterproof Surgical 316L Stainless Steel at BAZZARO. Anti-tarnish chunky hoops, sun medallion drops, and celestial huggies.",
    productSlugs: [
      "croissant-dome-hoops",
      "corda-braided-rope-hoops",
      "astraea-star-hoops",
      "caviar-beaded-hoops",
      "goccia-teardrop-hoops",
      "aurelia-tubular-hoops",
      "solis-station-hoops",
      "riviera-ribbed-huggies",
      "quadra-hammered-studs",
      "solaris-fan-tassel-drops",
      "fleur-baroque-pearl-drops",
      "nocturne-onyx-blossom-drops",
      "palma-monstera-drops",
      "helios-sunburst-drops",
      "lunaire-double-disc-drops",
      "astral-solar-medallion-drops",
      "bold-sculpted-oval-huggies",
    ],
  },
  {
    slug: "best-sellers",
    name: "Most Coveted Atelier Icons",
    description: "Explore our featured gold-tone earrings and printed canvas totes.",
    seoDescription: "Explore featured Croissant Dôme chunky hoops, Goccia teardrop earrings, Fleur baroque pearl drops and printed canvas totes at BAZZARO.",
    productSlugs: [
      "croissant-dome-hoops",
      "goccia-teardrop-hoops",
      "riviera-ribbed-huggies",
      "fleur-baroque-pearl-drops",
      "corda-braided-rope-hoops",
      "solaris-fan-tassel-drops",
      "helios-sunburst-drops",
      "penguin-parade-tote",
    ],
  },
  {
    slug: "archival-carry",
    name: "Carry Different · 18oz Canvas",
    description: "Architectural carry objects engineered with 18oz unbleached organic cotton duck canvas, solid antiqued brass hardware, and box-cross saddle stitching.",
    seoDescription: "Shop archival 18oz canvas carry and handcrafted studio tote bags at BAZZARO.",
    productSlugs: [
      "rustic-bloom-tote",
    ],
  },
  {
    slug: "everyday-essentials",
    name: "Permanent Atelier Objects",
    description: "Quiet talismans and dependable architectural carry designed for the cadence of daily life. Built with tactile stillness and zero planned obsolescence.",
    seoDescription: "Shop permanent collection everyday joaillerie and canvas carry at BAZZARO.",
    productSlugs: [
      "aurelia-tubular-hoops",
      "corda-braided-rope-hoops",
      "riviera-ribbed-huggies",
      "caviar-beaded-hoops",
      "croissant-dome-hoops",
      "quadra-hammered-studs",
      "be-kind-tote",
      "bold-sculpted-oval-huggies",
    ],
  },
  {
    slug: "gifting-editions",
    name: "Custom Gifting Suites",
    description: "Curated for corporate leaders and festive celebrations. Presented in rigid cocoa boxes with champagne ribbons, custom wax seals, and certificates of hallmark authenticity.",
    seoDescription: "Discover custom corporate, wedding, and festive gifting suites at BAZZARO.",
    productSlugs: [
      "fleur-baroque-pearl-drops",
      "croissant-dome-hoops",
      "astral-solar-medallion-drops",
      "solaris-fan-tassel-drops",
      "goccia-teardrop-hoops",
      "helios-sunburst-drops",
      "nocturne-onyx-blossom-drops",
      "aurelia-tubular-hoops",
    ],
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export async function getCollectionsAsync(): Promise<Collection[]> {
  const eligible = selectBudgetEarrings(await getProductsAsync(), isCataloguePhotoReady);
  // Avoid a thin price-only doorway page if the actual assortment falls below three.
  if (eligible.length < 3) return collections;
  return [...collections, {
    slug: BUDGET_EARRINGS_SLUG,
    name: "Earrings under ₹1,000",
    description: "Explore gold-tone hoops, huggies and studs below ₹1,000. Compare shapes and listed prices before choosing your next pair.",
    seoDescription: "Browse BAZZARO earrings under ₹1,000 in India, including gold-tone hoops, huggies and studs. Compare real product photos, dimensions and delivery information.",
    productSlugs: eligible.map(p => p.slug),
  }];
}

export async function getCollectionAsync(slug: string): Promise<Collection | undefined> {
  const list = await getCollectionsAsync();
  return list.find((c) => c.slug === slug) || collections.find((c) => c.slug === slug);
}

