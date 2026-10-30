import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { getCollectionsAsync, getCollectionAsync } from "@/lib/data/collections";
import { getProductsAsync } from "@/lib/data/products";
import { Sparkles, ArrowRight, ShieldCheck, Gem, Layers } from "lucide-react";

export async function generateStaticParams() {
  const collections = await getCollectionsAsync();
  return collections.map((c) => ({ collectionName: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collectionName: string }>;
}): Promise<Metadata> {
  const { collectionName } = await params;
  const collection = await getCollectionAsync(collectionName);
  if (!collection) return {};
  return {
    title: `${collection.name} — BAZZARO Atelier`,
    description: collection.seoDescription || collection.description,
  };
}

const COLLECTION_BANNERS: Record<
  string,
  {
    image: string;
    vol: string;
    material: string;
    curatorQuote: string;
  }
> = {
  "new-in": {
    image: "/images/hero_model_2k.jpg",
    vol: "VOLUME 01",
    material: "18K 18K PVD gold stainless steel · 18oz Duck Canvas",
    curatorQuote: "“Wearable sculpture and tactile objects forged for the cadence of now.”",
  },
  "solis-joaillerie": {
    image: "/images/monograph_solis.jpg",
    vol: "VOLUME 02",
    material: "2.5 µm 18K 18K PVD gold over 925 Recycled Silver",
    curatorQuote: "“Molten talismans born from hand-carved jeweler's wax in Paris and Jaipur.”",
  },
  "best-sellers": {
    image: "/images/monograph_candid.jpg",
    vol: "VOLUME 03",
    material: "Hallmarked Joaillerie & Architectural Carry",
    curatorQuote: "“Our most coveted creations — proven through daily wear across forty nations.”",
  },
  "archival-carry": {
    image: "/images/tote_hero.jpg",
    vol: "VOLUME 04",
    material: "18oz GOTS-Certified Duck Canvas · Antiqued Brass",
    curatorQuote: "“Carrying objects engineered with architectural volume and zero planned obsolescence.”",
  },
  "everyday-essentials": {
    image: "/images/shop_rings.jpg",
    vol: "VOLUME 05",
    material: "Minimalist Sculptural anti-tarnish stainless steel & Archival Canvas",
    curatorQuote: "“The quiet signatures you put on without thinking and refuse to take off.”",
  },
  "gifting-editions": {
    image: "/images/gifting_diwali.jpg",
    vol: "VOLUME 06",
    material: "Deep Cocoa Presentation Boxes · Beeswax Seals",
    curatorQuote: "“For leaders and loved ones: tangible remembrance preserved in fine metallurgy.”",
  },
};

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collectionName: string }>;
}) {
  const { collectionName } = await params;
  const collection = await getCollectionAsync(collectionName);
  if (!collection) notFound();

  const allProducts = await getProductsAsync();
  const collectionProducts = allProducts.filter((p) =>
    collection.productSlugs.includes(p.slug)
  );

  const banner = COLLECTION_BANNERS[collection.slug] || {
    image: "/images/hero_model_2k.jpg",
    vol: "ATELIER VOLUME",
    material: "18K PVD gold stainless steel & Archival Canvas",
    curatorQuote: "“Curated with deliberate care in limited editions.”",
  };

  const allCollections = await getCollectionsAsync();
  const otherCollections = allCollections.filter((c) => c.slug !== collection.slug).slice(0, 3);

  return (
    <div className="w-full bg-canvas text-ink min-h-screen">
      {/* Immersive Editorial Header Banner */}
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-16 md:pt-16 md:pb-24">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Collections", href: "/collections/" },
              { label: collection.name },
            ]}
          />

          <div className="mt-8 grid lg:grid-cols-[1.25fr_0.85fr] gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label mb-4">
                <Sparkles size={11} className="text-caramel" />
                <span>{banner.vol} · Curated Portfolio</span>
              </div>

              <h1 className="serif-display text-4xl sm:text-6xl md:text-7xl leading-[1.02] tracking-tight text-ink">
                {collection.name}
              </h1>

              <p className="font-editorial-serif text-xl sm:text-2xl text-ink/80 mt-5 leading-relaxed max-w-2xl">
                {collection.description}
              </p>

              <p className="font-editorial-serif text-lg text-cocoa italic mt-4">
                {banner.curatorQuote}
              </p>

              <div className="mt-8 pt-6 border-t border-line/60 flex flex-wrap items-center gap-6 text-xs font-mono text-cocoa">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-caramel" />
                  <span>{collectionProducts.length} Objects Curated</span>
                </div>
                <span>·</span>
                <span>{banner.material}</span>
                <span>·</span>
                <span>Complimentary Insured Air Transit</span>
              </div>
            </div>

            {/* Atmosphere Diptych Frame */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-line shadow-card bg-canvas">
              <Image
                src={banner.image}
                alt={collection.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-ivory">
                <span className="micro-label text-champagne text-[9px] tracking-widest block">
                  ATELIER PROVENANCE
                </span>
                <p className="font-editorial-serif text-lg italic truncate">
                  Paris Architecture × Jaipur Metallurgy
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Collection Product Grid */}
      <Container className="py-14 md:py-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-line">
          <span className="micro-label text-cocoa">
            ALL OBJECTS IN THIS EDITION ({collectionProducts.length})
          </span>
          <span className="text-xs font-mono text-cocoa/70">
            Lost-Wax Cast &amp; Hand-Screened
          </span>
        </div>

        <Reveal>
          <ProductGrid products={collectionProducts} />
        </Reveal>

        {/* Other Collections Navigation */}
        <div className="mt-24 pt-12 border-t border-line">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="micro-label text-caramel">CONTINUE BROWSING</span>
              <h3 className="serif-display text-2xl text-ink mt-1">Other Atelier Portfolios</h3>
            </div>
            <Link
              href="/collections/"
              className="micro-label text-cocoa hover:text-espresso underline text-xs"
            >
              View All Portfolios →
            </Link>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {otherCollections.map((col) => (
              <Link
                key={col.slug}
                href={`/collection/${col.slug}/`}
                className="group bg-surface rounded-2xl p-6 border border-line shadow-card hover:border-caramel/40 transition-colors block"
              >
                <span className="text-[10px] font-mono uppercase text-cocoa">Portfolio</span>
                <h4 className="serif-display text-xl text-ink mt-2 group-hover:text-cocoa transition-colors">
                  {col.name}
                </h4>
                <p className="text-xs text-ink/65 mt-2 line-clamp-2 font-sans">
                  {col.description}
                </p>
                <div className="mt-4 pt-3 border-t border-line/60 flex items-center justify-between text-xs text-cocoa">
                  <span>{col.productSlugs.length} Objects</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
