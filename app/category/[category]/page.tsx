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
    title: category.seoTitle,
    description: category.seoDescription,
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
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Categories", href: "/categories/" }, { label: category.name }]} />
      <SectionHeading
        eyebrow="Category"
        title={category.name}
        description={category.description}
        className="mt-6 mb-8"
      />

      <div className="flex flex-wrap gap-2 mb-10">
        {category.subCategories.map((sub) => (
          <Link
            key={sub.slug}
            href={`/category/${category.slug}/${sub.slug}/`}
            className="text-[11px] uppercase tracking-widest-plus border border-ink/20 rounded-brand px-4 py-2 hover:border-ink hover:text-red transition-colors"
          >
            {sub.name}
          </Link>
        ))}
      </div>

      <Reveal>
        <ProductGrid products={productList} />
      </Reveal>
    </Container>
  );
}
