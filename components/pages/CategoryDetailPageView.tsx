import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { Category, Product } from "@/lib/types";
import { isCataloguePhotoReady } from "@/lib/productPhotos";
import { totePriceAnswer } from "@/lib/tote-price-answer";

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

        {category.slug === "canvas" && (
          <section aria-label="Canvas tote prices and art prints" className="mb-6 rounded-brand border border-line bg-surface p-4 sm:p-6">
            <h2 className="font-serif text-xl">Art print canvas tote bags</h2>
            <p className="mt-2 text-sm leading-relaxed">{totePriceAnswer(productList, isCataloguePhotoReady)} Explore botanical linework, floral art, illustrated penguins and lettering prints.</p>
            <Link className="mt-3 inline-block underline text-sm" href="/guide/choosing-the-right-tote-size/">Compare our listed tote sizes</Link>
          </section>
        )}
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
        {category.slug === "canvas" && (
          <aside className="mt-10 rounded-brand border border-line bg-surface p-6 sm:p-8">
            <h2 className="font-serif text-2xl">Find a canvas tote that fits your everyday carry</h2>
            <p className="mt-3 text-sm leading-relaxed">Compare the dimensions and pocket details on each listing. Choose a floral print or a graphic design, then check the opening against your notebooks, essentials or sleeved device.</p>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link className="underline text-sm" href="/category/botanical-floral/">Browse floral tote bags</Link>
              <Link className="underline text-sm" href="/category/graphic-prints/">Browse graphic tote bags</Link>
              <Link className="underline text-sm" href="/guide/choosing-the-right-tote-size/">Canvas tote checklist for college and work</Link>
            </div>
          </aside>
        )}
      </Container>
    </div>
  );
}
