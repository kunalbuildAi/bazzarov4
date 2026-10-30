import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { getBrandsAsync } from "@/lib/data/brands";
import { Sparkles, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Atelier Maisons & Lines — BAZZARO",
  description: "Explore the specialized maisons and craft divisions of BAZZARO.",
};

const BRAND_IMAGES: Record<string, string> = {
  "bazzaro-studio": "/images/hero_model_2k.jpg",
  "bazzaro-joaillerie": "/images/monograph_candid.jpg",
  "bazzaro-archival": "/images/tote_hero.jpg",
};

export default async function BrandsPage() {
  const brands = await getBrandsAsync();

  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Maisons & Lines" }]} />

          <div className="mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
              <Sparkles size={11} className="text-caramel" />
              <span>Atelier Divisions</span>
            </div>
            <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight">
              Maisons &amp; Lines
            </h1>
            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
              Distinct design charters united by molten anti-tarnish stainless steel metallurgy, sculptural forms, and archival canvas.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 md:py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {brands.map((brand, i) => {
            const imgSrc = BRAND_IMAGES[brand.slug] || "/images/hero_model_2k.jpg";
            return (
              <Reveal key={brand.slug} delay={i * 90}>
                <Link
                  href={`/brand/${brand.slug}/`}
                  className="group block bg-surface rounded-2xl overflow-hidden border border-line shadow-card hover:shadow-card-hover hover:border-caramel/40 transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-canvas">
                    <Image
                      src={imgSrc}
                      alt={brand.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 text-ivory micro-label tracking-widest text-[10px]">
                      ATELIER ARCHIVE
                    </span>
                  </div>

                  <div className="p-7">
                    <span className="micro-label text-caramel">{brand.tagline}</span>
                    <h2 className="serif-display text-2xl text-ink mt-2 group-hover:text-cocoa transition-colors flex items-center justify-between">
                      <span>{brand.name}</span>
                      <ArrowUpRight size={18} className="text-cocoa/50 group-hover:text-cocoa transition-colors" />
                    </h2>
                    <p className="text-xs sm:text-sm text-ink/70 mt-3 font-sans leading-relaxed">
                      {brand.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
