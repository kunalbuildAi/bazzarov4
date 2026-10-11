import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { getCategoriesAsync, getCategoryAsync } from "@/lib/data/categories";
import { getProductsByCategoryAsync } from "@/lib/data/products";
import { Sparkles } from "lucide-react";

export async function generateStaticParams() {
  const categories = await getCategoriesAsync();
  return categories.flatMap((c) =>
    c.subCategories.map((s) => ({ category: c.slug, subCategory: s.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; subCategory: string }>;
}): Promise<Metadata> {
  const { category: categorySlug, subCategory: subSlug } = await params;
  const category = await getCategoryAsync(categorySlug);
  const sub = category?.subCategories.find((s) => s.slug === subSlug);
  if (!category || !sub) return {};
  return {
    title: `${sub.name} — ${category.name} | BAZZARO`,
    description: `Discover handcrafted ${sub.name.toLowerCase()} in our ${category.name} atelier. ${sub.description}`,
  };
}

export default async function SubCategoryPage({
  params,
}: {
  params: Promise<{ category: string; subCategory: string }>;
}) {
  const { category: categorySlug, subCategory: subSlug } = await params;
  const category = await getCategoryAsync(categorySlug);
  const sub = category?.subCategories.find((s) => s.slug === subSlug);
  if (!category || !sub) notFound();

  const productList = await getProductsByCategoryAsync(category.slug, sub.slug);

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
