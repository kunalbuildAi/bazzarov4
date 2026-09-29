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
  title: "Visual Lookbook — SS26 Atelier Edition | BAZZARO",
  description:
    "Explore our Spring/Summer 2026 atelier lookbook. Shop handprinted heavyweight cotton canvas totes directly from curated editorial scenes.",
  openGraph: {
    title: "Visual Lookbook — SS26 Atelier Edition | BAZZARO",
    description:
      "Explore our Spring/Summer 2026 atelier lookbook. Shop handprinted heavyweight cotton canvas totes directly from curated editorial scenes.",
    images: [
      {
        url: "/images/hero/hero-botanical.jpg",
        width: 1200,
        height: 800,
        alt: "BAZZARO Atelier Lookbook",
      },
    ],
  },
};

const RAW_SCENES = [
  {
    id: "botanical-morning",
    sceneNumber: "SCENE 01",
    label: "Botanical Morning",
    season: "Spring / Summer 2026",
    location: "Lodhi Art District & Flower Bazaar, New Delhi",
    image: "/images/hero/hero-botanical.jpg",
    tone: "cream" as const,
    headline: "Sunlit mornings, fresh florist stems, and soft handprinted blush florals.",
    description:
      "Crafted for effortless daily carrying — from morning espresso runs to weekend flower markets. The heavyweight unbleached cotton drape settles naturally with time, pairing soft blush prints with architectural tote proportions.",
    stylingTip:
      "Pair with raw selvedge denim, linen trench coats, or relaxed knitwear for an effortless Sunday silhouette.",
    materials: [
      "100% 16oz Unbleached Cotton Canvas",
      "Box-Stitched Shoulder Straps (28cm Drop)",
      "Interior Zip Security Pocket",
      "Water-repellent Base Reinforcement",
    ],
    palette: [
      { name: "Ecru Canvas", hex: "#F3EDDF" },
      { name: "Blush Flora", hex: "#D99B9B" },
      { name: "Leaf Olive", hex: "#6E7A68" },
      { name: "Deep Ink", hex: "#1C1A17" },
    ],
    hotspots: [
      { slug: "botanical-blush-tote", x: 44, y: 46 },
      { slug: "rosa-floral-tote", x: 26, y: 68 },
      { slug: "wildflower-tote", x: 74, y: 55 },
      { slug: "rustic-bloom-tote", x: 60, y: 78 },
    ],
  },
  {
    id: "studio-manga-art",
    sceneNumber: "SCENE 02",
    label: "Studio & Manga Art",
    season: "Contemporary Illustrative",
    location: "Hauz Khas Design Studio, New Delhi",
    image: "/images/hero/hero-anime.jpg",
    tone: "black" as const,
    headline: "Graphic linework, anime character studies, and spacious sketchpad carrying.",
    description:
      "A dialogue between Japanese pop culture linework and utilitarian carry. Roomy enough for a 15-inch laptop, A3 art pads, drafting pens, and daily essentials with high-contrast screen prints that stay crisp wash after wash.",
    stylingTip:
      "Contrast against monochrome streetwear, oversized blazers, and clean canvas sneakers for an art-director aesthetic.",
    materials: [
      "High-density Screen-printed Pigment",
      "Reinforced Dual Bar-tack Seams",
      "Internal Key Fob & Double Slip Pockets",
      "Heavyweight 450 GSM Canvas",
    ],
    palette: [
      { name: "Studio Charcoal", hex: "#181716" },
      { name: "Paper Cream", hex: "#EFE8DA" },
      { name: "Vermilion Accent", hex: "#A8192E" },
      { name: "Steel Grey", hex: "#7E8287" },
    ],
    hotspots: [
      { slug: "anime-art-tote", x: 50, y: 44 },
      { slug: "manga-scene-tote", x: 28, y: 64 },
      { slug: "penguin-parade-tote", x: 72, y: 60 },
    ],
  },
  {
    id: "atelier-mindful-living",
    sceneNumber: "SCENE 03",
    label: "The Atelier & Mindful Living",
    season: "Signature Craft Series",
    location: "Bazzaro Jaipur Handloom Workshop",
    image: "/images/hero/hero-atelier.jpg",
    tone: "cream" as const,
    headline: "Everyday affirmations, vintage botanical roses, and intentional artisan craft.",
    description:
      "Rooted in quiet luxury and slow living. Each tote in this series carries uplifting typography and heritage botanical drawings, hand-finished with meticulous double-turned hems that outlast fast fashion cycles.",
    stylingTip:
      "Complements monochrome earthy palettes — sand, oatmeal, terracotta, and soft washed linen shirts.",
    materials: [
      "Pre-washed Shrink-resistant Canvas",
      "Natural Cotton Webbing Handles",
      "Anti-fray Bound Seams",
      "OEKO-TEX Certified Eco Pigments",
    ],
    palette: [
      { name: "Warm Biscuit", hex: "#E8DEC8" },
      { name: "Vintage Rose", hex: "#B86B77" },
      { name: "Espresso Ink", hex: "#2E241E" },
      { name: "Soft Sage", hex: "#8A9A86" },
    ],
    hotspots: [
      { slug: "be-kind-tote", x: 38, y: 52 },
      { slug: "vintage-rose-tote", x: 68, y: 46 },
      { slug: "we-are-all-won-tote", x: 54, y: 75 },
    ],
  },
  {
    id: "urban-transit",
    sceneNumber: "SCENE 04",
    label: "Urban Transit & Daily Commute",
    season: "Architectural Utilitarian",
    location: "Connaught Place & Metro Transit, New Delhi",
    image: "/images/hero/hero-street.jpg",
    tone: "black" as const,
    headline: "Structured everyday carries built for dynamic commutes and studio journeys.",
    description:
      "Engineered with structural gussets and balanced strap weight distribution. Designed to transition smoothly from morning transit to client reviews and evening gallery openings without losing its clean geometric silhouette.",
    stylingTip:
      "Style with tailored wool coats, boxy denim jackets, or relaxed tailored trousers.",
    materials: [
      "16oz Heavyweight Natural Cotton",
      "Reinforced Cross-stitched Handle Bases",
      "Concealed Secure Phone Pocket",
      "Flat-bottom Self-standing Gusset",
    ],
    palette: [
      { name: "Graphite", hex: "#21201D" },
      { name: "Unbleached Ecru", hex: "#F5EFE6" },
      { name: "Cobalt Ink", hex: "#2B4C7E" },
      { name: "Amber Ochre", hex: "#C78D46" },
    ],
    hotspots: [
      { slug: "artists-canvas-mockup-tote", x: 45, y: 50 },
      { slug: "classic-canvas-mockup-tote", x: 26, y: 66 },
      { slug: "chemistry-nerd-tote", x: 74, y: 58 },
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
        price: prod?.price ?? 600,
        compareAtPrice: prod?.compareAtPrice ?? 1200,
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
    <div className="bg-cream min-h-screen">
      {/* Editorial Hero Header */}
      <section className="border-b border-ink/10 pt-8 pb-14 md:pt-12 md:pb-20 bg-gradient-to-b from-cream-dark/30 to-cream">
        <Container>
          <Breadcrumbs items={[{ label: "Lookbook" }]} />

          <div className="mt-8 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red/10 border border-red/20 text-red text-xs font-semibold tracking-widest-plus uppercase mb-4">
              <Sparkles size={13} />
              <span>Edition IV · Spring / Summer 2026</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl tracking-display text-ink font-normal leading-[1.05]">
              The Visual Lookbook
            </h1>

            <p className="text-base sm:text-lg text-ink/70 mt-5 max-w-2xl font-sans leading-relaxed">
              Curated editorial vignettes shot on location across New Delhi and Jaipur. 
              Explore the craftsmanship, discover how each tote settles in its natural environment, 
              and tap the markers on any image to shop directly.
            </p>

            <div className="flex flex-wrap items-center gap-6 mt-8 pt-6 border-t border-ink/10 text-xs text-ink/60 font-mono">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-red" />
                <span>4 Curated Visual Scenes</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-ink/40" />
                <span>13 Limited Edition Studio Totes</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-ink/40" />
                <span>100% Heavyweight Handloom Cotton</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Interactive Lookbook Container */}
      <Container className="py-12 md:py-16">
        <LookbookInteractive scenes={scenes} />

        {/* Bottom Banner: View Full Collection */}
        <section className="mt-24 p-8 sm:p-12 rounded-brand bg-ink text-cream relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <span className="text-[11px] uppercase tracking-widest-plus text-cream/60 font-mono block mb-2">
              Beyond the Lookbook
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-cream font-normal leading-tight">
              Looking for a specific illustration or custom monogram?
            </h3>
            <p className="text-sm text-cream/70 mt-4 leading-relaxed">
              Browse our complete catalog of 17 studio totes, explore category curations, 
              or filter by canvas weight, handle drop, and interior organization.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <Link
                href="/shop/"
                className="px-6 py-3 rounded-brand bg-cream text-ink text-xs font-semibold tracking-wide hover:bg-cream-dark transition-all flex items-center gap-2"
              >
                <ShoppingBag size={15} />
                <span>Explore All Studio Totes</span>
              </Link>
              <Link
                href="/categories/"
                className="px-6 py-3 rounded-brand border border-cream/20 text-cream text-xs font-semibold tracking-wide hover:bg-cream/10 transition-all flex items-center gap-2"
              >
                <span>View Collections</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
