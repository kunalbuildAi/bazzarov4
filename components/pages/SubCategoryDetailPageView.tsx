import React from "react";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { Category, SubCategory, Product } from "@/lib/types";
import { Sparkles } from "lucide-react";

export function SubCategoryDetailPageView({
  category,
  sub,
  productList,
}: {
  category: Category;
  sub: SubCategory;
  productList: Product[];
}) {
  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Categories", href: "/categories/" },
              { label: category.name, href: `/category/${category.slug}/` },
              { label: sub.name },
            ]}
          />

          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
              <Sparkles size={11} className="text-caramel" />
              <span>{category.name} · Curated Edit</span>
            </div>
            <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight">
              {sub.name}
            </h1>
            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
              {sub.description}
            </p>
            <div className="mt-6 flex items-center gap-3 micro-label text-cocoa">
              <span className="size-2 rounded-full bg-caramel" />
              <span>{productList.length} Atelier Creation{productList.length === 1 ? "" : "s"}</span>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <Reveal>
          <ProductGrid products={productList} />
        </Reveal>
      </Container>
    </div>
  );
}
