import Link from "next/link";
import { Category } from "@/lib/types";
import { cn } from "@/lib/cn";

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
  const allSizes = ["One Size (38 × 40 cm)"];
  const allBrands = ["bazzaro-studio"];
  const allColors = ["Natural Cream", "Ecru / Floral", "Ecru / Anime", "Ecru / Graphic"];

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
    <aside aria-label="Filters" className="w-full">
      {hasFilters && (
        <Link
          href={clearHref()}
          className="text-[11px] uppercase tracking-widest-plus text-red hover:underline block mb-6"
        >
          Clear all filters
        </Link>
      )}

      <FilterGroup label="Category">
        <Link
          href={hrefFor({ category: undefined })}
          className={cn(
            "block py-1 text-[13px] hover:text-red transition-colors",
            !active.category ? "text-ink font-medium" : "text-ink/70"
          )}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={hrefFor({ category: c.slug })}
            className={cn(
              "block py-1 text-[13px] hover:text-red transition-colors",
              active.category === c.slug ? "text-ink font-medium" : "text-ink/70"
            )}
          >
            {c.name}
          </Link>
        ))}
      </FilterGroup>

      <FilterGroup label="Size">
        {allSizes.map((size) => (
          <Link
            key={size}
            href={hrefFor({ size: active.size === size ? undefined : size })}
            className={cn(
              "block py-1 text-[13px] hover:text-red transition-colors",
              active.size === size ? "text-ink font-medium" : "text-ink/70"
            )}
          >
            {size}
          </Link>
        ))}
      </FilterGroup>

      <FilterGroup label="Color">
        {allColors.map((color) => (
          <Link
            key={color}
            href={hrefFor({ color: active.color === color ? undefined : color })}
            className={cn(
              "block py-1 text-[13px] hover:text-red transition-colors",
              active.color === color ? "text-ink font-medium" : "text-ink/70"
            )}
          >
            {color}
          </Link>
        ))}
      </FilterGroup>

      <FilterGroup label="Brand">
        {allBrands.map((brand) => (
          <Link
            key={brand}
            href={hrefFor({ brand: active.brand === brand ? undefined : brand })}
            className={cn(
              "block py-1 text-[13px] hover:text-red transition-colors capitalize",
              active.brand === brand ? "text-ink font-medium" : "text-ink/70"
            )}
          >
            {brand.replace(/-/g, " ")}
          </Link>
        ))}
      </FilterGroup>

      <FilterGroup label="Condition">
        <Link
          href={hrefFor({ sale: active.sale ? undefined : true })}
          className={cn(
            "block py-1 text-[13px] hover:text-red transition-colors",
            active.sale ? "text-ink font-medium" : "text-ink/70"
          )}
        >
          On Sale
        </Link>
        <Link
          href={hrefFor({ fresh: active.fresh ? undefined : true })}
          className={cn(
            "block py-1 text-[13px] hover:text-red transition-colors",
            active.fresh ? "text-ink font-medium" : "text-ink/70"
          )}
        >
          New arrivals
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
      <h3 className="text-[11px] uppercase tracking-widest-plus text-ink/60 mb-3">
        {label}
      </h3>
      <div>{children}</div>
    </div>
  );
}
