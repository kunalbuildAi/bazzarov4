import { Guide } from "@/lib/types";
import { wordpressEnabled, fetchWordPressGuides } from "@/lib/wordpress";

export const guides: Guide[] = [
  {
    slug: "stainless-steel-pvd-care",
    title: "Stainless Steel Gold-Tone Care: The Anti-Tarnish Manual",
    excerpt: "Surgical-grade 316L stainless steel with an anti-tarnish gold-tone finish is 100% waterproof and built to endure. Here is how to maintain its radiant finish.",
    category: "Jewellery Care",
    publishedAt: "2026-06-15",
    readTime: "4 min read",
    content: [
      "316L surgical-grade stainless steel with an anti-tarnish gold-tone finish is virtually indestructible: 100% waterproof, sweatproof, and resistant to environmental oxidation. Unlike cheap brass or fashion alloys, it will never flake, rust, or turn your skin green.",
      "You can comfortably wear BAZZARO earrings in the shower, during high-intensity gym sessions, and through humid monsoons. The surgical steel base and durable finish provide high resistance to moisture and daily wear.",
      "To maintain mirror luster, simply rinse with lukewarm water and mild organic soap if needed, then wipe dry with a soft cloth. Store each pair in its unbleached linen pouch when traveling to prevent scratch friction from keys or other hard items.",
    ],
  },
  {
    slug: "lost-wax-casting-atelier",
    title: "Precision Metallurgy: From Sculpted Wax to Surgical Steel",
    excerpt:
      "Inside our atelier: how our sculptural earrings and chunky hoops are cast and finished for lifelong waterproof wear.",
    category: "Craftsmanship",
    publishedAt: "2026-06-01",
    readTime: "5 min read",
    content: [
      "Every BAZZARO jewellery piece begins with a sculpted physical wax model. We carve organic silhouettes by hand, exploring fluid contours and balanced weight distribution.",
      "Once perfected, the wax form is encased in a ceramic investment plaster and placed in a high-temperature kiln. The wax melts away entirely, hence 'lost wax', leaving behind a pristine negative cavity of microscopic precision.",
      "Certified surgical 316L stainless steel is cast into the chamber, filling every contour. After cooling, each piece is hand-deburred, ultrasonic cleaned, polished to a mirror sheen, and given a protective anti-tarnish gold-tone finish.",
    ],
  },
  {
    slug: "bespoke-gifting-etiquette",
    title: "The Art of Corporate & Wedding Gifting",
    excerpt:
      "Why mass-produced corporate swag is obsolete, and how to create lasting memory with personalized wax-sealed luxury suites.",
    category: "Gifting Suites",
    publishedAt: "2026-05-20",
    readTime: "4 min read",
    content: [
      "In an era overwhelmed by ephemeral plastic novelty items, executive recipients appreciate weight and silence. A thoughtful gift should feel like an heirloom from the very moment the wax seal is broken.",
      "Our Gifting Directorate works with wedding parties and corporate executives to create custom gifting suites: waterproof 316L stainless steel talismans, hot-stamped metallic foil linen boxes, and custom embroidered 18oz canvas carry.",
      "Lead time for custom monograms is typically 10 to 14 days. Every suite is shipped in insured tamper-evident packaging directly to recipients or presented in collective vanity trunks.",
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
      "Air dry flat or hang away from harsh direct sunlight. Never tumble dry: gentle air drying keeps the canvas weave taut and the solid brass hardware spotless.",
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
      "Our interior pockets feature brass zipper security so passport, keys, and phone stay upright and accessible rather than sinking to the bottom of the bag.",
      "Check the handle drop: a 28cm drop provides comfortable shoulder clearance even over heavyweight winter coats.",
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export async function getGuidesAsync(): Promise<Guide[]> {
  if (!wordpressEnabled) return guides;
  const remote = await fetchWordPressGuides();
  return remote.length ? remote : guides;
}
