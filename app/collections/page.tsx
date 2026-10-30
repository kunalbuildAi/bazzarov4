import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { getCollectionsAsync } from "@/lib/data/collections";
import { Sparkles, ArrowUpRight, Gem, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "The Atelier Portfolios & Collections — BAZZARO",
  description:
    "Curated fine jewellery anti-tarnish stainless steel series, numbered lost-wax castings, and archival 18oz canvas carry. Explore the BAZZARO collections.",
};

const COLLECTION_VISUALS: Record<
  string,
  {
    image: string;
    vol: string;
    materials: string;
    tagline: string;
    badge: string;
  }
> = {
  "new-in": {
    image: "/images/hero_model_2k.jpg",
    vol: "Vol. 01",
    materials: "18K 18K PVD gold & 18oz Canvas",
    tagline: "The SS26 Atelier Drop",
    badge: "Just Released",
  },
  "solis-joaillerie": {
    image: "/images/monograph_solis.jpg",
    vol: "Vol. 02",
    materials: "18K PVD gold layer · surgical stainless steel Core",
    tagline: "Lost-Wax Cast Joaillerie",
    badge: "Haute Edition",
  },
  "best-sellers": {
    image: "/images/monograph_candid.jpg",
    vol: "Vol. 03",
    materials: "Fine anti-tarnish stainless steel & Archival Canvas",
    tagline: "Most Coveted Atelier Icons",
    badge: "Signature",
  },
  "archival-carry": {
    image: "/images/tote_hero.jpg",
    vol: "Vol. 04",
    materials: "18oz GOTS Organic Canvas & Solid Brass",
    tagline: "Carry Different · 18oz Canvas",
    badge: "Archival Series",
  },
  "everyday-essentials": {
    image: "/images/shop_rings.jpg",
    vol: "Vol. 05",
    materials: "Wearable Sculpture for Daily Cadence",
    tagline: "Permanent Atelier Objects",
    badge: "Permanent",
  },
  "gifting-editions": {
    image: "/images/gifting_diwali.jpg",
    vol: "Vol. 06",
    materials: "Custom Linen Boxes · Wax Seals",
    tagline: "Bespoke Festive & Corporate Suites",
    badge: "Private Gifting",
  },
};

export default async function CollectionsPage() {
  const collections = await getCollectionsAsync();
  const featured = collections[0];
  const secondary = collections.slice(1);

  return (
    <div className="w-full bg-canvas text-ink min-h-screen">
      {/* Editorial Header Section */}
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-14 md:pt-16 md:pb-20">
        <Container>
          <Breadcrumbs items={[{ label: "Collections" }]} />

          <div className="mt-8 grid lg:grid-cols-[1.3fr_0.9fr] gap-10 items-end">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
                <Sparkles size={11} className="text-caramel" />
                <span>The Atelier Portfolios · SS26</span>
              </div>
              <h1 className="serif-display text-4xl sm:text-6xl lg:text-7xl mt-5 leading-[0.98] tracking-tight">
                Curated <br />
                <span className="italic font-normal text-cocoa">Collections.</span>
              </h1>
              <p className="font-editorial-serif text-xl sm:text-2xl text-ink/80 mt-5 max-w-2xl leading-relaxed">
                Seasonal monographs, numbered lost-wax anti-tarnish stainless steel drops, and architectural carry engineered to outlive trends.
              </p>
            </div>

            {/* Quick Fast-Jump Navigation Pills */}
            <div className="bg-surface rounded-2xl p-6 border border-line shadow-card space-y-3">
              <span className="foil-stamp text-xs">PORTFOLIO INDEX</span>
              <div className="flex flex-wrap gap-2 pt-2">
                {collections.map((col) => (
                  <Link
                    key={col.slug}
                    href={`/collection/${col.slug}/`}
                    className="text-xs px-3 py-1.5 rounded-full bg-canvas/60 border border-line hover:border-caramel hover:text-espresso transition-colors font-sans"
                  >
                    {col.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Monumental Featured Collection Hero Spread */}
      {featured && (
        <section className="py-12 md:py-20 border-b border-line">
          <Container>
            <div className="flex items-center gap-3 mb-6">
              <span className="micro-label text-caramel flex items-center gap-1.5">
                <Sparkles size={12} />
                FEATURED MONOGRAPH
              </span>
              <span className="text-line">—</span>
              <span className="text-xs font-mono text-cocoa">CHAPTER 01</span>
            </div>

            <div className="bg-surface rounded-3xl overflow-hidden border border-line shadow-card grid lg:grid-cols-[1.1fr_0.9fr] items-center">
              {/* Image Frame */}
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[540px] overflow-hidden bg-canvas">
                <Image
                  src={COLLECTION_VISUALS[featured.slug]?.image || "/images/hero_model_2k.jpg"}
                  alt={featured.name}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-ivory">
                  <span className="micro-label text-champagne text-[10px] tracking-widest">
                    {COLLECTION_VISUALS[featured.slug]?.vol || "VOL. 01"} · NUMBERED DROP
                  </span>
                  <p className="font-editorial-serif text-2xl italic mt-1">
                    {COLLECTION_VISUALS[featured.slug]?.materials}
                  </p>
                </div>
              </div>

              {/* Narrative Content */}
              <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-between h-full space-y-6">
                <div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-caramel/15 text-cocoa font-medium">
                    {COLLECTION_VISUALS[featured.slug]?.badge || "Featured"}
                  </span>
                  <h2 className="serif-display text-3xl sm:text-5xl text-ink mt-4 leading-tight">
                    {featured.name}
                  </h2>
                  <p className="font-editorial-serif text-lg sm:text-xl text-ink/75 mt-4 leading-relaxed">
                    {featured.description}
                  </p>

                  <div className="mt-6 pt-6 border-t border-line/60 flex items-center gap-4 text-xs font-mono text-cocoa">
                    <span>{featured.productSlugs.length} Curated Objects</span>
                    <span>·</span>
                    <span>Insured Air Transit</span>
                  </div>
                </div>

                <div>
                  <Link
                    href={`/collection/${featured.slug}/`}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-espresso text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-all duration-300 font-medium shadow-sm group"
                  >
                    <span>Explore This Chapter</span>
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* The Asymmetrical Collections Grid */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-4 border-b border-line">
            <div>
              <span className="micro-label text-caramel">ARCHIVAL EDITIONS</span>
              <h2 className="serif-display text-3xl sm:text-4xl text-ink mt-1">The Atelier Directory</h2>
            </div>
            <p className="text-xs font-mono text-cocoa">
              {collections.length} Total Curated Chapters
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {secondary.map((col, idx) => {
              const meta = COLLECTION_VISUALS[col.slug] || {
                image: "/images/shop_earrings.jpg",
                vol: `Vol. 0${idx + 2}`,
                materials: "Handcrafted Atelier Series",
                tagline: col.name,
                badge: "Limited Edition",
              };

              return (
                <Reveal key={col.slug} delay={idx * 80}>
                  <Link
                    href={`/collection/${col.slug}/`}
                    className="group block bg-surface rounded-3xl overflow-hidden border border-line shadow-card hover:shadow-card-hover hover:border-caramel/40 transition-all duration-300 flex flex-col h-full"
                  >
                    {/* Media Frame */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-canvas">
                      <Image
                        src={meta.image}
                        alt={col.name}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                      
                      {/* Top Badges */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                        <span className="micro-label text-[10px] tracking-widest px-2.5 py-1 rounded-full bg-surface/90 text-ink backdrop-blur-sm border border-line">
                          {meta.vol}
                        </span>
                        <span className="micro-label text-[10px] tracking-widest px-2.5 py-1 rounded-full bg-espresso/80 text-ivory backdrop-blur-sm">
                          {col.productSlugs.length} Objects
                        </span>
                      </div>

                      {/* Bottom Image Subtitle */}
                      <div className="absolute bottom-3.5 left-4 right-4 text-ivory">
                        <span className="micro-label text-champagne text-[9px] tracking-widest block">
                          MATERIALITY
                        </span>
                        <p className="font-editorial-serif text-sm italic truncate">
                          {meta.materials}
                        </p>
                      </div>
                    </div>

                    {/* Card Narrative */}
                    <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-cocoa">
                            {meta.badge}
                          </span>
                          <span className="text-caramel text-xs">✦</span>
                        </div>

                        <h3 className="serif-display text-2xl text-ink mt-2 group-hover:text-cocoa transition-colors leading-snug">
                          {col.name}
                        </h3>

                        <p className="text-xs sm:text-sm text-ink/70 mt-2.5 font-sans leading-relaxed line-clamp-2">
                          {col.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-line/60 flex items-center justify-between text-xs text-cocoa">
                        <span className="micro-label text-[10px] group-hover:text-espresso transition-colors">
                          Inspect Edition
                        </span>
                        <ArrowUpRight
                          size={14}
                          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Bottom Gifting Concierge Banner */}
      <section className="py-16 bg-espresso text-ivory">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="micro-label text-champagne">BESPOKE CURATION</span>
            <h2 className="serif-display text-3xl sm:text-5xl leading-tight">
              Custom Corporate &amp; Wedding Suites
            </h2>
            <p className="font-editorial-serif text-lg sm:text-xl text-ivory/80 max-w-xl mx-auto leading-relaxed">
              Curate a custom suite combining 18K PVD gold joaillerie, personalized wax-sealed greeting cards, and 18oz archival canvas carry.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                href="/collection/gifting-editions/"
                className="px-8 py-3.5 rounded-full bg-caramel text-ivory text-xs uppercase tracking-widest-plus hover:bg-champagne hover:text-espresso transition-all font-medium inline-flex items-center gap-2"
              >
                <span>View Gifting Edition</span>
                <ArrowRight size={13} />
              </Link>
              <Link
                href="/contact/"
                className="px-8 py-3.5 rounded-full border border-white/20 text-ivory text-xs uppercase tracking-widest-plus hover:bg-white/10 transition-colors"
              >
                Inquire with Concierge
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
