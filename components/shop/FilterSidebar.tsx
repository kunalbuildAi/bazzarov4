import Link from "next/link";
import { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface ActiveFilters {
  category?: string;
  size?: string;
  color?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sale?: boolean;
  fresh?: boolean;
  sort?: string;
}

export function FilterSidebar({
  categories,
  active,
  basePath = "/shop/",
}: {
  categories: Category[];
  active: ActiveFilters;
  basePath?: string;
}) {
  const allBrands = [
    { slug: "bazzaro-joaillerie", name: "BAZZARO Joaillerie" },
    { slug: "bazzaro-studio", name: "BAZZARO Studio" },
  ];

  function hrefFor(updates: Partial<ActiveFilters>): string {
    const merged = { ...active, ...updates };
    const sp = new URLSearchParams();
    if (merged.category) sp.set("category", merged.category);
    if (merged.size) sp.set("size", merged.size);
    if (merged.color) sp.set("color", merged.color);
    if (merged.brand) sp.set("brand", merged.brand);
    if (merged.minPrice) sp.set("min", String(merged.minPrice));
    if (merged.maxPrice) sp.set("max", String(merged.maxPrice));
    if (merged.sale) sp.set("sale", "1");
    if (merged.fresh) sp.set("new", "1");
    if (merged.sort && merged.sort !== "featured") sp.set("sort", merged.sort);
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  function clearHref() {
    return basePath;
  }

  const hasFilters =
    active.category ||
    active.size ||
    active.color ||
    active.brand ||
    active.minPrice ||
    active.maxPrice ||
    active.sale ||
    active.fresh;

  return (
    <aside aria-label="Filters" className="w-full hidden lg:block">
      {hasFilters && (
        <div className="mb-6 pb-4 border-b border-line/60 flex items-center justify-between">
          <span className="micro-label text-cocoa font-semibold">Active Filter</span>
          <Link
            href={clearHref()}
            className="text-[11px] uppercase tracking-widest text-caramel hover:text-espresso transition-colors"
          >
            Clear all
          </Link>
        </div>
      )}

      <FilterGroup label="Categories">
        <Link
          href={hrefFor({ category: undefined })}
          className={cn(
            "flex items-center justify-between py-1.5 text-xs transition-colors",
            !active.category ? "text-espresso font-semibold" : "text-ink/70 hover:text-espresso"
          )}
        >
          <span>All Objects</span>
          {!active.category && <span className="h-1.5 w-1.5 rounded-full bg-caramel" />}
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={hrefFor({ category: c.slug })}
            className={cn(
              "flex items-center justify-between py-1.5 text-xs transition-colors",
              active.category === c.slug ? "text-espresso font-semibold" : "text-ink/70 hover:text-espresso"
            )}
          >
            <span>{c.name}</span>
            {active.category === c.slug && <span className="h-1.5 w-1.5 rounded-full bg-caramel" />}
          </Link>
        ))}
      </FilterGroup>

      <FilterGroup label="Atelier Line">
        {allBrands.map((brand) => (
          <Link
            key={brand.slug}
            href={hrefFor({ brand: active.brand === brand.slug ? undefined : brand.slug })}
            className={cn(
              "flex items-center justify-between py-1.5 text-xs transition-colors",
              active.brand === brand.slug ? "text-espresso font-semibold" : "text-ink/70 hover:text-espresso"
            )}
          >
            <span>{brand.name}</span>
            {active.brand === brand.slug && <span className="h-1.5 w-1.5 rounded-full bg-caramel" />}
          </Link>
        ))}
      </FilterGroup>

      <FilterGroup label="Curations">
        <Link
          href={hrefFor({ fresh: active.fresh ? undefined : true })}
          className={cn(
            "flex items-center justify-between py-1.5 text-xs transition-colors",
            active.fresh ? "text-espresso font-semibold" : "text-ink/70 hover:text-espresso"
          )}
        >
          <span>New Studio Editions</span>
          {active.fresh && <span className="h-1.5 w-1.5 rounded-full bg-caramel" />}
        </Link>
        <Link
          href={hrefFor({ sale: active.sale ? undefined : true })}
          className={cn(
            "flex items-center justify-between py-1.5 text-xs transition-colors",
            active.sale ? "text-espresso font-semibold" : "text-ink/70 hover:text-espresso"
          )}
        >
          <span>Atelier Archive Specials</span>
          {active.sale && <span className="h-1.5 w-1.5 rounded-full bg-caramel" />}
        </Link>
      </FilterGroup>
    </aside>
  );
}

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      <h3 className="micro-label text-ink/50 mb-3 tracking-widest-plus">
        {label}
      </h3>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}
