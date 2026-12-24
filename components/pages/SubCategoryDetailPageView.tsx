import React from "react";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { Category, SubCategory, Product } from "@/lib/types";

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
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-brand bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
                            <span>{category.name} · Curated Edit</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl mt-4 leading-tight">
              {sub.name}
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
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
        {category.subCategories.length > 1 && (
          <nav aria-label="Explore more styles" className="mb-8 flex flex-wrap gap-3">
            {category.subCategories.filter((style) => style.slug !== sub.slug).map((style) => (
              <a key={style.slug} href={`/category/${category.slug}/${style.slug}/`} className="rounded-brand border border-line px-4 py-2 text-sm font-medium hover:border-brand hover:text-brand">
                {style.name}
              </a>
            ))}
          </nav>
        )}
        <Reveal>
          <ProductGrid products={productList} />
        </Reveal>
        {category.slug === "jewellery" && (
          <aside className="mt-10 rounded-brand border border-line bg-surface p-6 sm:p-8">
            <h2 className="font-serif text-2xl">Choose the right earring silhouette</h2>
            <p className="mt-3 text-sm leading-relaxed">Compare dimensions and closure options before choosing a pair. Our buying guides explain the difference between close-fitting huggies, classic round hoops and longer statement drops.</p>
            <div className="mt-5 flex flex-wrap gap-4">
              <a className="underline text-sm" href="/guide/huggie-vs-hoop-earrings/">Huggie vs hoop earrings: size and fit</a>
              <a className="underline text-sm" href="/guide/earrings-for-office-and-evenings/">Everyday earrings for office and evenings</a>
            </div>
          </aside>
        )}
      </Container>
    </div>
  );
}
