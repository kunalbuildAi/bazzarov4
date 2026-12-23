import React from "react";
import { EditorialPanel } from "@/components/ui/EditorialPanel";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { Brand, Product } from "@/lib/types";


export function BrandDetailPageView({
  brand,
  brandProducts,
}: {
  brand: Brand;
  brandProducts: Product[];
}) {


  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Maisons", href: "/brands/" }, { label: brand.name }]} />

          <div className="mt-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-brand bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
                                <span>{brand.tagline}</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl mt-4 leading-tight">
                {brand.name}
              </h1>
              <p className="font-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
                {brand.description}
              </p>
            </div>

            <div className="relative aspect-[16/10] rounded-brand overflow-hidden border border-line shadow-card">
              <EditorialPanel label="Design line" title={brand.name} tone="dark" photoSlug={brandProducts[0]?.slug} />
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="mb-8 flex items-center justify-between pb-4 border-b border-line">
          <span className="micro-label text-cocoa">
            {brandProducts.length} Atelier Creation{brandProducts.length === 1 ? "" : "s"}
          </span>
          <span className="text-xs font-sans text-cocoa/70">Signature Atelier Series</span>
        </div>

        <Reveal>
          <ProductGrid products={brandProducts} />
        </Reveal>
      </Container>
    </div>
  );
}
