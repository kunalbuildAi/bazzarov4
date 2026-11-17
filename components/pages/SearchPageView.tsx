import { useState, useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Search as SearchIcon, Sparkles } from "lucide-react";
import type { Product } from "@/lib/types";

const POPULAR_SEARCHES = [
  "Chunky Hoops",
  "Baroque Pearl Drops",
  "Waterproof Earrings",
  "18oz Canvas Tote",
  "Botanical Floral Tote",
  "Huggies & Studs",
  "Corporate Gifting",
];

interface SearchPageViewProps {
  initialProducts: Product[];
}

export function SearchPageView({ initialProducts }: SearchPageViewProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const q = params.get("q") || "";
      setQuery(q);
    }
  }, []);

  const trimmed = query.trim();
  const tokens = trimmed.toLowerCase().split(/\s+/).filter(Boolean);

  const results = tokens.length
    ? initialProducts.filter((p) => {
        const haystack = [
          p.name,
          p.description,
          p.categorySlug,
          p.subCategorySlug,
          p.brandSlug,
          p.material,
          ...p.colors,
          ...(p.keywords || []),
        ]
          .join(" ")
          .toLowerCase();
        return tokens.every((t) => haystack.includes(t));
      })
    : [];

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (trimmed) {
        url.searchParams.set("q", trimmed);
      } else {
        url.searchParams.delete("q");
      }
      window.history.pushState({}, "", url.toString());
    }
  }

  function handleSuggestionClick(term: string) {
    setQuery(term);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("q", term);
      window.history.pushState({}, "", url.toString());
    }
  }

  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Search" }]} />

          <div className="mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
              <Sparkles size={11} className="text-caramel" />
              <span>
                {trimmed ? `${results.length} result${results.length === 1 ? "" : "s"} found` : "Catalogue Index"}
              </span>
            </div>
            <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight">
              {trimmed ? `Search: “${trimmed}”` : "Search the Atelier"}
            </h1>
            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
              Find precious 316L stainless steel talismans, sculptural objects, and archival 18oz canvas silhouettes.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="max-w-2xl mb-12">
          <form onSubmit={handleSearchSubmit} className="relative">
            <label className="sr-only" htmlFor="search-input">
              Search catalogue
            </label>
            <div className="relative flex items-center bg-surface border border-line rounded-full shadow-card focus-within:border-caramel focus-within:ring-1 focus-within:ring-caramel transition-all">
              <SearchIcon size={18} className="text-cocoa ml-5 shrink-0" />
              <input
                id="search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by piece name, anti-tarnish stainless steel, stone, or canvas…"
                className="w-full bg-transparent px-4 py-4 text-sm sm:text-base text-ink focus:outline-none placeholder:text-ink/40"
              />
              <button
                type="submit"
                className="mr-2 px-6 py-2.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-colors"
              >
                Search
              </button>
            </div>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="micro-label text-cocoa text-[10px] mr-1">SUGGESTIONS:</span>
            {POPULAR_SEARCHES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleSuggestionClick(item)}
                className="text-xs px-3 py-1 rounded-full bg-surface border border-line/80 text-ink/75 hover:border-caramel hover:text-espresso transition-colors cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {trimmed && results.length === 0 ? (
          <div className="bg-surface rounded-2xl p-12 text-center border border-line shadow-card max-w-xl mx-auto my-8">
            <span className="foil-stamp text-xs">NO EXACT MATCH</span>
            <h2 className="serif-display text-2xl text-ink mt-3">No Pieces Found</h2>
            <p className="font-editorial-serif text-lg text-ink/75 mt-3 leading-relaxed">
              We couldn&apos;t find an exact match for &ldquo;{trimmed}&rdquo;. Explore our permanent catalogue or connect with our concierge.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="/shop/"
                className="px-8 py-3 rounded-full bg-espresso text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-colors"
              >
                Browse All Creations
              </Link>
            </div>
          </div>
        ) : (
          <ProductGrid products={trimmed ? results : initialProducts} />
        )}
      </Container>
    </div>
  );
}
