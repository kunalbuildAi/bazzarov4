import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getProductsAsync } from "@/lib/data/products";
import {
  LookbookInteractive,
  LookbookScene,
  LookbookItem,
} from "@/components/lookbook/LookbookInteractive";
import { Sparkles, ArrowRight, ShoppingBag } from "lucide-react";

export const metadata: Metadata = {
  title: "Visual Lookbook — The Haute Monograph",
  description:
    "Explore the BAZZARO Monograph. High jewellery vermeil silhouettes and archival 18oz canvas carry captured on location in Paris and Jaipur.",
  openGraph: {
    title: "Visual Lookbook — The Haute Monograph | BAZZARO",
    description:
      "Explore the BAZZARO Monograph. High jewellery vermeil silhouettes and archival 18oz canvas carry captured on location in Paris and Jaipur.",
    images: [
      {
        url: "/images/hero_model_2k.jpg",
        width: 1200,
        height: 800,
        alt: "BAZZARO Haute Lookbook Monograph",
      },
    ],
  },
};

const RAW_SCENES = [
  {
    id: "scene-solis-vermeil",
    sceneNumber: "SCENE 01",
    label: "The Molten Solis",
    season: "Permanent Joaillerie",
    location: "Studio Saint-Germain, Paris",
    image: "/images/hero_model_2k.jpg",
    tone: "cream" as const,
    headline: "Liquid 18K vermeil talismans, sun-drenched skin, and sculptural forms.",
    description:
      "Captured in the warm afternoon glow of Saint-Germain. Sculpted lost-wax casting in solid 925 sterling silver layered with 2.5 microns of molten 18K gold. Designed to catch light dynamically as you move.",
    stylingTip:
      "Layer the Solis Amulet against an open collar linen shirt or pair the sculptural cuff with minimalist black cashmere.",
    materials: [
      "18K Gold Vermeil (2.5 µm thick)",
      "Recycled 925 Sterling Silver Core",
      "Hand-finished Satin Lustre",
      "Hypoallergenic & Nickel-free",
    ],
    palette: [
      { name: "Liquid Vermeil", hex: "#C7AA7A" },
      { name: "Warm Parchment", hex: "#F4EBDD" },
      { name: "Caramel Bronze", hex: "#A9855F" },
      { name: "Deep Ink", hex: "#2B211B" },
    ],
    hotspots: [
      { slug: "solis-amulet", x: 48, y: 52 },
      { slug: "solis-cuff", x: 28, y: 68 },
      { slug: "sculpted-drop-earrings", x: 72, y: 45 },
    ],
  },
  {
    id: "scene-archival-carry",
    sceneNumber: "SCENE 02",
    label: "Carry Different",
    season: "Archival 18oz Edition",
    location: "Jaipur Textile & Metallurgy Foundry",
    image: "/images/tote_hero.jpg",
    tone: "black" as const,
    headline: "Architectural carry objects crafted in 18oz unbleached organic canvas.",
    description:
      "A radical departure from flimsy throwaway cotton bags. Heavy unbleached duck canvas over 500 GSM, reinforced with double box-cross saddle stitching, interior brass zipper security, and balanced strap drops.",
    stylingTip:
      "Pairs effortlessly with tailored trench coats, raw Japanese denim, or relaxed monochrome tailoring.",
    materials: [
      "18oz GOTS-Certified Duck Canvas",
      "Solid Antiqued Brass Hardware",
      "Concealed 16-Inch Laptop Sleeve",
      "Water-based Botanical Pigments",
    ],
    palette: [
      { name: "Raw Ecru", hex: "#EAE0CF" },
      { name: "Espresso Ink", hex: "#2B211B" },
      { name: "Cocoa Leather", hex: "#806044" },
      { name: "Solid Brass", hex: "#B89758" },
    ],
    hotspots: [
      { slug: "archival-everyday-tote", x: 42, y: 46 },
      { slug: "botanical-blush-tote", x: 62, y: 70 },
      { slug: "rosa-floral-tote", x: 25, y: 60 },
    ],
  },
  {
    id: "scene-nocturne-moment",
    sceneNumber: "SCENE 03",
    label: "The Cinematic Evening",
    season: "Nocturne & Grand Soirée",
    location: "Palais Royal Arcades & Salon",
    image: "/images/moment_poster.jpg",
    tone: "cream" as const,
    headline: "High drama, brutalist geometry, and captivating evening radiance.",
    description:
      "When the twilight dims, gold comes alive. Sculptural molten earrings that graze the shoulder and weighty signet rings created to command attention without uttering a word.",
    stylingTip:
      "Wear as a singular focal statement with dramatic backless evening wear or sharp structured tuxedos.",
    materials: [
      "Lost-Wax Hand-carved Moulds",
      "Bezel-set Natural Gemstones",
      "Laser-hallmarked 925 Guarantee",
      "Microfiber Preservation Pouch",
    ],
    palette: [
      { name: "Champagne Gold", hex: "#D4AF37" },
      { name: "Nocturne Espresso", hex: "#1F1713" },
      { name: "Caramel Patina", hex: "#A9855F" },
      { name: "Oatmeal Linen", hex: "#E8DEC8" },
    ],
    hotspots: [
      { slug: "contour-hoops", x: 50, y: 40 },
      { slug: "orbit-ring", x: 30, y: 65 },
      { slug: "form-ring", x: 70, y: 55 },
    ],
  },
  {
    id: "scene-gifting-monograph",
    sceneNumber: "SCENE 04",
    label: "Bespoke Gifting Suites",
    season: "Atelier Gifting Monograph",
    location: "BAZZARO Private Salon, Mumbai",
    image: "/images/gifting_diwali.jpg",
    tone: "black" as const,
    headline: "Personalized wax seals, hot-stamped gold foil, and linen keepsake boxes.",
    description:
      "From bespoke wedding favours to Fortune 500 festive tokens. Each suite is presented in rigid linen-embossed keepsake boxes with custom wax seals and certificates of hallmark authenticity.",
    stylingTip:
      "Inquire with our Gifting Directorate for custom monogramming, engraved talismans, and bulk luxury suites.",
    materials: [
      "Rigid Linen-Embossed Presentation Box",
      "Hand-poured Wax Seal with Ribbon",
      "Foil-stamped Serigraph Cards",
      "Tamper-proof Courier Envelopes",
    ],
    palette: [
      { name: "Gold Foil", hex: "#C7AA7A" },
      { name: "Festive Crimson", hex: "#631A24" },
      { name: "Ivory Parchment", hex: "#FFFDF8" },
      { name: "Cocoa Deep", hex: "#1A120E" },
    ],
    hotspots: [
      { slug: "solis-amulet", x: 45, y: 48 },
      { slug: "sculpted-drop-earrings", x: 25, y: 62 },
      { slug: "archival-everyday-tote", x: 75, y: 55 },
    ],
  },
];

export default async function LookbookPage() {
  const allProducts = await getProductsAsync();
  const productMap = new Map(allProducts.map((p) => [p.slug, p]));

  // Populate raw scenes with real product pricing, ratings, and imagery
  const scenes: LookbookScene[] = RAW_SCENES.map((rawScene) => {
    const items: LookbookItem[] = rawScene.hotspots.map((h) => {
      const prod = productMap.get(h.slug);
      return {
        slug: h.slug,
        name: prod?.name || h.slug.replace(/-/g, " "),
        price: prod?.price ?? 2450,
        compareAtPrice: prod?.compareAtPrice ?? 3800,
        currency: prod?.currency || "INR",
        imageSrc: `/images/products/${h.slug}.jpg`,
        category: prod?.categorySlug,
        material: prod?.material,
        rating: prod?.rating ?? 4.9,
        reviewCount: prod?.reviewCount ?? 28,
        stock: prod?.stock ?? 50,
        x: h.x,
        y: h.y,
      };
    });

    return {
      id: rawScene.id,
      sceneNumber: rawScene.sceneNumber,
      label: rawScene.label,
      season: rawScene.season,
      location: rawScene.location,
      image: rawScene.image,
      tone: rawScene.tone,
      headline: rawScene.headline,
      description: rawScene.description,
      stylingTip: rawScene.stylingTip,
      materials: rawScene.materials,
      palette: rawScene.palette,
      items,
    };
  });

  return (
    <div className="bg-canvas min-h-screen text-ink">
      {/* Editorial Hero Header */}
      <section className="border-b border-line pt-10 pb-16 md:pt-16 md:pb-20 bg-surface/40">
        <Container>
          <Breadcrumbs items={[{ label: "The Lookbook Monograph" }]} />

          <div className="mt-8 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label mb-4">
              <Sparkles size={12} className="text-caramel" />
              <span>Chapter 06 · The Visual Monograph</span>
            </div>

            <h1 className="serif-display text-4xl sm:text-6xl md:text-7xl text-ink font-normal leading-[1.03]">
              The Haute Monograph
            </h1>

            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-5 max-w-2xl leading-relaxed">
              Vignettes captured on location in Paris, Jaipur, and New Delhi. 
              Discover how molten vermeil and architectural canvas live in motion. 
              Tap any hotspot on the frames to inspect and shop pieces directly.
            </p>

            <div className="flex flex-wrap items-center gap-6 mt-8 pt-6 border-t border-line/60 micro-label text-cocoa">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-caramel" />
                <span>4 Editorial Chapters</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-cocoa/50" />
                <span>Interactive Hotspots</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-cocoa/50" />
                <span>Paris &amp; Jaipur Archives</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Interactive Lookbook Container */}
      <Container className="py-12 md:py-20">
        <LookbookInteractive scenes={scenes} />

        {/* Bottom Banner: View Full Collection */}
        <section className="mt-24 p-8 sm:p-14 rounded-2xl bg-espresso text-ivory relative overflow-hidden border border-white/10 shadow-card">
          <div className="relative z-10 max-w-2xl">
            <span className="micro-label text-champagne block mb-2">
              BEYOND THE MONOGRAPH
            </span>
            <h3 className="serif-display text-3xl sm:text-4xl text-ivory font-normal leading-tight">
              Looking for a specific heirloom or bespoke corporate edition?
            </h3>
            <p className="font-editorial-serif text-lg text-ivory/75 mt-4 leading-relaxed">
              Explore our permanent jewelry edits, fine vermeil talismans, and heavyweight canvas carry with complimentary insured transit.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <Link
                href="/shop/"
                className="px-8 py-3.5 rounded-full bg-caramel text-ivory text-xs uppercase tracking-widest-plus hover:bg-champagne hover:text-espresso transition-all flex items-center gap-2 font-medium"
              >
                <ShoppingBag size={14} />
                <span>Explore All Creations</span>
              </Link>
              <Link
                href="/collections/"
                className="px-8 py-3.5 rounded-full border border-white/20 text-ivory text-xs uppercase tracking-widest-plus hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <span>Browse Curations</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
