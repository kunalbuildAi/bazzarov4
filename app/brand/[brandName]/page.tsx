import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { getBrandsAsync, getBrandAsync } from "@/lib/data/brands";
import { getProductsByBrandAsync, getProductsAsync } from "@/lib/data/products";
import { Sparkles } from "lucide-react";

export async function generateStaticParams() {
  const brands = await getBrandsAsync();
  return brands.map((b) => ({ brandName: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brandName: string }>;
}): Promise<Metadata> {
  const { brandName } = await params;
  const brand = await getBrandAsync(brandName);
  if (!brand) return {};
  return {
    title: `${brand.name} — BAZZARO`,
    description: `${brand.tagline} Discover the dedicated collection at BAZZARO.`,
  };
}

const BRAND_HERO_IMAGES: Record<string, string> = {
  "bazzaro-studio": "/images/hero_model_2k.jpg",
  "bazzaro-joaillerie": "/images/monograph_candid.jpg",
  "bazzaro-archival": "/images/tote_hero.jpg",
};

export default async function BrandPage({
  params,
}: {
  params: Promise<{ brandName: string }>;
}) {
  const { brandName } = await params;
  const brand = await getBrandAsync(brandName);
  if (!brand) notFound();

  // If a sub-line has no direct items assigned by brandSlug, fall back gracefully to all products
  let brandProducts = await getProductsByBrandAsync(brand.slug);
  if (brandProducts.length === 0) {
    brandProducts = await getProductsAsync();
  }

  const heroImg = BRAND_HERO_IMAGES[brand.slug] || "/images/hero_model_2k.jpg";

  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Maisons", href: "/brands/" }, { label: brand.name }]} />

          <div className="mt-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
                <Sparkles size={11} className="text-caramel" />
                <span>{brand.tagline}</span>
              </div>
              <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight">
                {brand.name}
              </h1>
              <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
                {brand.description}
              </p>
            </div>

            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-line shadow-card">
              <Image
                src={heroImg}
                alt={brand.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="mb-8 flex items-center justify-between pb-4 border-b border-line">
          <span className="micro-label text-cocoa">
            {brandProducts.length} Atelier Creation{brandProducts.length === 1 ? "" : "s"}
          </span>
          <span className="text-xs font-mono text-cocoa/70">Paris · Jaipur Series</span>
        </div>

        <Reveal>
          <ProductGrid products={brandProducts} />
        </Reveal>
      </Container>
    </div>
  );
}
