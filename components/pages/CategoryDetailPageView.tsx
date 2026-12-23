import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { Category, Product } from "@/lib/types";

export function CategoryDetailPageView({
  category,
  productList,
}: {
  category: Category;
  productList: Product[];
}) {
  return (
    <div className="w-full bg-canvas text-ink py-10 md:py-16">
      <Container>
        <Breadcrumbs items={[{ label: "Categories", href: "/categories/" }, { label: category.name }]} />
        <SectionHeading
          eyebrow="Department Portfolio"
          title={category.name}
          description={category.description}
          level="h1"
          className="mt-6 mb-8"
        />

        <div className="flex flex-wrap gap-2.5 mb-10 pb-4 border-b border-line/60">
          {category.subCategories.filter(sub => productList.some(p => p.subCategorySlug === sub.slug || (category.slug === "jewellery" && (sub.slug === "earrings" || (sub.slug === "hoop-earrings" && /hoops?|huggies?/i.test(p.slug)) || (sub.slug === "huggie-earrings" && /huggies?/i.test(p.slug)) || (sub.slug === "drop-earrings" && /drops?/i.test(p.slug)))))).map((sub) => (
            <Link
              key={sub.slug}
              href={`/category/${category.slug}/${sub.slug}/`}
              className="micro-label border border-line bg-surface px-4 py-2 hover:border-brand-cocoa hover:text-brand-cocoa transition-all duration-200"
            >
              {sub.name}
            </Link>
          ))}
        </div>

        <Reveal>
          <ProductGrid products={productList} />
        </Reveal>
      </Container>
    </div>
  );
}
