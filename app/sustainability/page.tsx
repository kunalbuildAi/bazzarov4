import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowUpRight, Leaf, ShieldCheck, RefreshCw, Globe, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Sustainability & Craft",
  description:
    "Learn about BAZZARO's commitment to circular production, sustainable low-impact fibers, certified Italian tanning, and ethical craftsmanship.",
};

const PILLARS = [
  {
    icon: Leaf,
    title: "Earthborn Materials",
    description:
      "From raw organic GOTS-certified cotton and unbleached golden jute to vegetable-tanned Italian hides, 94% of our materials are biodegradable or circular.",
  },
  {
    icon: ShieldCheck,
    title: "Lifetime Repair Architecture",
    description:
      "Every seam is bar-tacked, stress points reinforced with solid brass rivets, and edge coats hand-painted to withstand decades of daily commuting.",
  },
  {
    icon: Globe,
    title: "Carbon-Neutral Delivery",
    description:
      "We calculate and offset 100% of transport emissions from our partner ateliers directly to your doorstep via verified reforestation initiatives.",
  },
  {
    icon: RefreshCw,
    title: "Zero-Plastic Packaging",
    description:
      "All orders ship in 100% recycled unbleached kraft cardboard, sealed with water-activated paper tape and wrapped in organic cotton dust bags.",
  },
];

export default function SustainabilityPage() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="relative h-[48vh] min-h-[380px] w-full overflow-hidden bg-ink">
        <Image
          src="/images/editorial/eco-edit.jpg"
          alt="Artisanal sustainable tote bag crafting"
          fill
          priority
          unoptimized
          className="object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-12 md:p-20 text-cream max-w-4xl">
          <span className="text-[11px] uppercase tracking-[0.24em] text-cream/70 font-mono">
            Crafted With Purpose
          </span>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl md:text-7xl leading-[0.95] tracking-[-0.04em]">
            Sustainable by Design.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-cream/80 max-w-xl leading-relaxed">
            We don’t produce seasonal waste. We engineer timeless daily carry designed to outlive trends, soften with age, and leave a lighter footprint.
          </p>
        </div>
      </div>

      <Container className="py-14 md:py-24 max-w-4xl">
        <Breadcrumbs items={[{ label: "Sustainability" }]} />

        <div className="mt-12 space-y-16">
          <section className="space-y-6 text-base sm:text-lg leading-relaxed text-ink/80">
            <h2 className="font-display text-3xl sm:text-4xl text-ink">
              Our Environmental Charter
            </h2>
            <p>
              The most sustainable bag is the one you don&apos;t have to replace next season. At BAZZARO, sustainability isn’t an afterthought capsule collection — it is the foundational criteria for every material, atelier relationship, and silhouette we develop.
            </p>
            <p>
              We prioritize materials that originate from regenerative soil: organic cotton duck canvas grown without synthetic pesticides, natural golden jute fibers naturally irrigated by rainfall, and certified Italian full-grain hides tanned with natural tree bark tannins rather than heavy chromium salts.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl sm:text-3xl text-ink mb-8">
              Core Principles
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
              {PILLARS.map((p, idx) => (
                <div
                  key={idx}
                  className="border border-ink/15 p-6 rounded-sm bg-cream-dark/20 space-y-3"
                >
                  <p.icon size={22} strokeWidth={1.5} className="text-red" />
                  <h3 className="font-display text-xl text-ink">{p.title}</h3>
                  <p className="text-sm text-ink/70 leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-ink/15 pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl text-ink">Explore The Eco Edit</h3>
              <p className="text-sm text-ink/65 mt-1">Discover low-impact carry engineered from raw jute and organic canvas.</p>
            </div>
            <Link
              href="/collections/the-eco-edit"
              className="inline-flex items-center gap-2 bg-ink text-cream px-6 py-3.5 text-[11px] font-medium uppercase tracking-widest-plus hover:bg-red transition-colors"
            >
              Shop sustainable totes
              <ArrowUpRight size={15} />
            </Link>
          </section>
        </div>
      </Container>
    </div>
  );
}
