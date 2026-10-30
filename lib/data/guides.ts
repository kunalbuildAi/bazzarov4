import { Guide } from "@/lib/types";

export const guides: Guide[] = [
  {
    slug: "vermeil-care-preservation",
    title: "The 18K Vermeil Preservation Manual",
    excerpt:
      "2.5 microns of molten 18K gold over solid 925 sterling silver is built to endure. Here is how to maintain its luminous satin sheen.",
    category: "Joaillerie Care",
    publishedAt: "2026-06-15",
    readTime: "4 min read",
    content: [
      "Gold vermeil is a noble, regulated luxury metallurgy: 100% recycled 925 sterling silver plated with a generous 2.5 microns of pure 18-karat gold. Unlike flash-plated brass, it does not flake or oxidize when handled with mindful intention.",
      "The golden rule of vermeil preservation is 'last on, first off'. Put on your vermeil hoops, huggies, and drops after applying perfumes, lotions, and sunscreens. Alcohol vapors and cosmetic silicones can dull the hand-polished satin luster over time.",
      "Never use ultrasonic cleaners with harsh chemicals or abrasive jewelers' rouges. Instead, gently buff your piece with the complimentary microfiber atelier polishing cloth provided in every box, and store each piece separately in its unbleached linen pouch to prevent surface friction.",
    ],
  },
  {
    slug: "lost-wax-casting-atelier",
    title: "Lost-Wax Casting: From Sculpted Wax to Solid Silver",
    excerpt:
      "Inside our Jaipur foundry: how our brutalist signets and molten cuffs are carved and cast by generational master metalsmiths.",
    category: "Craftsmanship",
    publishedAt: "2026-06-01",
    readTime: "5 min read",
    content: [
      "Every BAZZARO jewellery piece begins not on a 3D printer, but in jeweler's carving wax. Our Paris designers sketch organic brutalist curves, which our Jaipur artisans carve by hand using heated steel spatulas and files.",
      "Once perfected, the wax form is encased in a ceramic investment plaster and placed in a high-temperature kiln. The wax melts away entirely — hence 'lost wax' — leaving behind a pristine negative cavity of microscopic precision.",
      "Liquid recycled 925 sterling silver heated to over 960°C is poured into the vacuum chamber, filling every curve. After cooling, each piece is hand-chiseled, deburred, quenched, and polished with diamond paste before entering the 18K vermeil bath.",
    ],
  },
  {
    slug: "bespoke-gifting-etiquette",
    title: "The Art of Bespoke Corporate & Wedding Gifting",
    excerpt:
      "Why mass-produced corporate swag is obsolete, and how to create lasting memory with personalized wax-sealed luxury suites.",
    category: "Gifting Suites",
    publishedAt: "2026-05-20",
    readTime: "4 min read",
    content: [
      "In an era overwhelmed by ephemeral plastic novelty items, executive recipients appreciate weight and silence. A thoughtful gift should feel like an heirloom from the very moment the wax seal is broken.",
      "Our Gifting Directorate works with wedding parties and corporate executives to create custom bespoke suites: serialized vermeil talismans, hot-stamped gold foil linen boxes, and custom embroidered 18oz canvas carry.",
      "Lead time for bespoke monograms is typically 10 to 14 days. Every suite is shipped in insured tamper-evident packaging directly to recipients or presented in collective vanity trunks.",
    ],
  },
  {
    slug: "how-to-style-a-tote-bag",
    title: "How to Style Architectural 18oz Canvas",
    excerpt:
      "A structured canvas silhouette is an architectural carrying object. Here is how to pair it with fluid tailoring and raw denim.",
    category: "Styling",
    publishedAt: "2026-05-02",
    readTime: "4 min read",
    content: [
      "Heavyweight 18oz canvas reads best when it does not fight the rest of your silhouette. Pair it with raw selvedge denim, oversized trench coats, or clean monochrome tailoring.",
      "Carried by the reinforced top handles, the tote sits close to the body and creates an intentional vertical line. Slung over the shoulder, the 28cm handle drop settles naturally under the arm.",
      "Allow the canvas to break in gracefully. Like raw Japanese denim, unbleached cotton duck canvas softens and records the contours of your daily commutes without sacrificing structural integrity.",
    ],
  },
  {
    slug: "caring-for-canvas-totes",
    title: "A Guide to Caring for Archival Canvas Carry",
    excerpt:
      "18oz unbleached organic cotton duck canvas is engineered for decades. Here is how to maintain the weave.",
    category: "Care",
    publishedAt: "2026-04-18",
    readTime: "3 min read",
    content: [
      "Natural unbleached duck canvas softens gracefully over time. Small smudges can be spot-cleaned with a cool damp cloth and mild organic soap rather than washing the entire tote.",
      "Because our pieces are screenprinted with non-toxic botanical water-based pigments, avoid chlorine bleaches and petroleum solvents.",
      "Air dry flat or hang away from harsh direct sunlight. Never tumble dry — gentle air drying keeps the canvas weave taut and the solid brass hardware spotless.",
    ],
  },
  {
    slug: "choosing-the-right-tote-size",
    title: "Choosing the Right Canvas Carry Volume",
    excerpt:
      "Everyday carry, studio portfolios, or weekend travel: how to select the right proportion.",
    category: "Guides",
    publishedAt: "2026-04-01",
    readTime: "4 min read",
    content: [
      "An everyday tote should fit a 15 or 16-inch laptop, water flask, leather notebook, and personal essentials with room to spare.",
      "Our interior pockets feature brass zipper security so passport, keys, and phone stay elevated and accessible rather than sinking to the bottom of the bag.",
      "Check the handle drop: a 28cm drop provides effortless shoulder clearance even over heavyweight winter coats.",
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
