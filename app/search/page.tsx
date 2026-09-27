import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { getProductsAsync } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the BAZZARO catalogue by name, material, color or keyword.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  const products = await getProductsAsync();

  const results = tokens.length
    ? products.filter((p) => {
        const haystack = [
          p.name,
          p.description,
          p.categorySlug,
          p.subCategorySlug,
          p.brandSlug,
          ...p.colors,
        ]
          .join(" ")
          .toLowerCase();
        return tokens.every((t) => haystack.includes(t));
      })
    : [];

  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Search" }]} />
      <SectionHeading
        eyebrow={query ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Type to search"}
        title="Search"
        description="Search the catalogue by name, material, color or keyword."
        className="mt-6 mb-8"
      />

      <form action="/search" method="get" className="mb-10">
        <label className="sr-only" htmlFor="q">
          Search
        </label>
        <div className="flex border-b border-ink/25 focus-within:border-ink transition-colors">
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Search totes, materials, colors…"
            autoFocus={Boolean(query)}
            className="w-full bg-transparent py-3 text-lg focus:outline-none placeholder:text-ink/50"
          />
          <button
            type="submit"
            className="text-[11px] uppercase tracking-widest-plus px-4 py-2 hover:text-red transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {query && results.length === 0 ? (
        <div className="text-center py-16" role="status" aria-live="polite">
          <p className="text-sm text-ink/60">
            Nothing matched &ldquo;{query}&rdquo;. Try a different keyword or{" "}
            <Link href="/shop/" className="underline hover:text-red">
              browse all totes
            </Link>
            .
          </p>
        </div>
      ) : (
        <ProductGrid products={results} />
      )}
    </Container>
  );
}
