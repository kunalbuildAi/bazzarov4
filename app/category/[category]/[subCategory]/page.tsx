import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Reveal } from "@/components/motion/Reveal";
import { getCategoriesAsync, getCategoryAsync, getSubCategory } from "@/lib/data/categories";
import { getProductsByCategoryAsync } from "@/lib/data/products";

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
    title: `${sub.name} — ${category.name}`,
    description: `Shop ${sub.name.toLowerCase()} in ${category.name} at BAZZARO. ${sub.description}`,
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
    <Container className="py-10 md:py-16">
      <Breadcrumbs
        items={[
          { label: "Categories", href: "/categories/" },
          { label: category.name, href: `/category/${category.slug}/` },
          { label: sub.name },
        ]}
      />
      <SectionHeading
        eyebrow={category.name}
        title={sub.name}
        description={sub.description}
        className="mt-6 mb-10"
      />

      <Reveal>
        <ProductGrid products={productList} />
      </Reveal>
    </Container>
  );
}
