import { Collection } from "@/lib/types";
import { medusaEnabled, fetchMedusaCollections } from "@/lib/medusa";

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
      "archival-everyday-tote",
      "astraea-star-hoops",
      "botanical-blush-tote",
      "rosa-floral-tote",
    ],
  },
  {
    slug: "solis-joaillerie",
    name: "The Solis Joaillerie Series",
    description: "Hand-sculpted in surgical 316L stainless steel with vacuum PVD 18K gold plating. Lost-wax cast sun talismans, organic contour hoops, and sculptural huggies.",
    seoDescription: "Shop the Solis Joaillerie Series in waterproof 316L stainless steel with 18K PVD gold plating at BAZZARO. Anti-tarnish chunky hoops, sun medallion drops, and celestial huggies.",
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
    description: "Our definitive signatures loved by clients worldwide. From the iconic Croissant Dôme Hoops to the 18oz Archival Carry Tote.",
    seoDescription: "Discover BAZZARO's most-loved icons: Croissant Dôme chunky hoops, Goccia teardrop earrings, Fleur baroque pearl drops, and the 18oz Archival Carry Tote.",
    productSlugs: [
      "croissant-dome-hoops",
      "goccia-teardrop-hoops",
      "riviera-ribbed-huggies",
      "fleur-baroque-pearl-drops",
      "corda-braided-rope-hoops",
      "solaris-fan-tassel-drops",
      "archival-everyday-tote",
      "helios-sunburst-drops",
      "botanical-blush-tote",
      "penguin-parade-tote",
      "vintage-rose-tote",
    ],
  },
  {
    slug: "archival-carry",
    name: "Carry Different · 18oz Canvas",
    description: "Architectural carry objects engineered with 18oz unbleached organic cotton duck canvas, solid antiqued brass hardware, and box-cross saddle stitching.",
    seoDescription: "Shop archival 18oz canvas carry and handcrafted studio tote bags at BAZZARO.",
    productSlugs: [
      "archival-everyday-tote",
      "botanical-blush-tote",
      "rosa-floral-tote",
      "vintage-rose-tote",
      "wildflower-tote",
      "rustic-bloom-tote",
      "anime-art-tote",
      "manga-scene-tote",
      "classic-canvas-mockup-tote",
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
      "archival-everyday-tote",
      "botanical-blush-tote",
      "be-kind-tote",
      "vintage-rose-tote",
      "bold-sculpted-oval-huggies",
    ],
  },
  {
    slug: "gifting-editions",
    name: "Bespoke Gifting Suites",
    description: "Curated for corporate leaders and festive celebrations. Presented in rigid cocoa boxes with champagne ribbons, custom wax seals, and certificates of hallmark authenticity.",
    seoDescription: "Discover bespoke corporate, wedding, and festive gifting suites at BAZZARO.",
    productSlugs: [
      "fleur-baroque-pearl-drops",
      "croissant-dome-hoops",
      "astral-solar-medallion-drops",
      "solaris-fan-tassel-drops",
      "goccia-teardrop-hoops",
      "helios-sunburst-drops",
      "archival-everyday-tote",
      "nocturne-onyx-blossom-drops",
      "aurelia-tubular-hoops",
    ],
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export async function getCollectionsAsync(): Promise<Collection[]> {
  if (!medusaEnabled) return collections;
  try {
    const remote = await fetchMedusaCollections();
    if (!remote.length) return collections;
    // Keep local collections authoritative for curation, productSlugs, and descriptions.
    const localMap = new Map(collections.map((c) => [c.slug, c]));
    for (const r of remote) {
      if (localMap.has(r.slug)) {
        const local = localMap.get(r.slug)!;
        localMap.set(r.slug, {
          ...local,
          name: local.name || r.name,
          productSlugs: local.productSlugs.length ? local.productSlugs : r.productSlugs,
        });
      } else {
        localMap.set(r.slug, r);
      }
    }
    return Array.from(localMap.values());
  } catch {
    return collections;
  }
}

export async function getCollectionAsync(slug: string): Promise<Collection | undefined> {
  const list = await getCollectionsAsync();
  return list.find((c) => c.slug === slug) || collections.find((c) => c.slug === slug);
}

