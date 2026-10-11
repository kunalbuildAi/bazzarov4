import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { getCategoriesAsync, getCategoryAsync } from "@/lib/data/categories";
import { getProductsByCategoryAsync } from "@/lib/data/products";

export async function generateStaticParams() {
  const categories = await getCategoriesAsync();
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = await getCategoryAsync(categorySlug);
  if (!category) return {};
  return {
    title: `${category.name} | BAZZARO Atelier`,
    description: category.seoDescription || category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = await getCategoryAsync(categorySlug);
  if (!category) notFound();

  const productList = await getProductsByCategoryAsync(category.slug);

  return (
    <div className="w-full bg-canvas text-ink py-10 md:py-16">
      <Container>
        <Breadcrumbs items={[{ label: "Categories", href: "/categories/" }, { label: category.name }]} />
        <SectionHeading
          eyebrow="Department Portfolio"
          title={category.name}
          description={category.description}
          className="mt-6 mb-8"
        />

        <div className="flex flex-wrap gap-2.5 mb-10 pb-4 border-b border-line/60">
          {category.subCategories.map((sub) => (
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
