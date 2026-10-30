"use client";

import * as React from "react";
import Link from "next/link";
import { SlidersHorizontal, Check, RotateCcw } from "lucide-react";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/Badge";
import { Separator } from "@/components/ui/separator";
import { Category } from "@/lib/types";
import { ActiveFilters } from "./FilterSidebar";
import { cn } from "@/lib/utils";

export function ProductFilterSheet({
  categories,
  active,
  totalCount,
  basePath = "/shop/",
}: {
  categories: Category[];
  active: ActiveFilters;
  totalCount: number;
  basePath?: string;
}) {
  const [open, setOpen] = React.useState(false);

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

  const activeCount = [
    active.category,
    active.size,
    active.color,
    active.brand,
    active.sale,
    active.fresh,
  ].filter(Boolean).length;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest-plus border border-line bg-surface text-ink hover:border-cocoa hover:text-cocoa transition-all shadow-xs lg:hidden"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Filters</span>
          {activeCount > 0 && (
            <Badge variant="caramel" className="h-4 px-1.5 text-[9px]">
              {activeCount}
            </Badge>
          )}
        </button>
      </SheetTrigger>

      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col justify-between">
        <div>
          <SheetHeader className="p-6 border-b border-line/60">
            <div className="flex items-center justify-between">
              <div>
                <span className="micro-label text-brand-cocoa font-semibold">Filter &amp; Refine</span>
                <SheetTitle className="text-2xl mt-1">Filter Products</SheetTitle>
              </div>
            </div>
            <SheetDescription>
              Showing {totalCount} products across jewellery and canvas tote collections.
            </SheetDescription>
          </SheetHeader>

          <div className="p-6 space-y-6 max-h-[calc(100vh-220px)] overflow-y-auto">
            {/* Category Filter */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="micro-label text-ink/70">Category</span>
                {active.category && (
                  <Link
                    href={hrefFor({ category: undefined })}
                    onClick={() => setOpen(false)}
                    className="text-[10px] text-caramel hover:underline uppercase tracking-wider"
                  >
                    Reset
                  </Link>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={hrefFor({ category: undefined })}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "px-3 py-1.5 text-xs border rounded-none transition-all",
                    !active.category
                      ? "border-espresso bg-espresso text-ivory"
                      : "border-line bg-surface text-ink hover:border-cocoa"
                  )}
                >
                  All Categories
                </Link>
                {categories.map((c) => {
                  const isSelected = active.category === c.slug;
                  return (
                    <Link
                      key={c.slug}
                      href={hrefFor({ category: isSelected ? undefined : c.slug })}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "px-3 py-1.5 text-xs border rounded-none transition-all inline-flex items-center gap-1.5",
                        isSelected
                          ? "border-espresso bg-espresso text-ivory font-medium"
                          : "border-line bg-surface text-ink hover:border-cocoa"
                      )}
                    >
                      {isSelected && <Check className="h-3 w-3" />}
                      {c.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Atelier Drops & Condition */}
            <div>
              <span className="micro-label text-ink/70 block mb-3">Editions & Status</span>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href={hrefFor({ fresh: active.fresh ? undefined : true })}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "p-3 border text-left transition-all",
                    active.fresh
                      ? "border-caramel bg-caramel/10 text-cocoa"
                      : "border-line bg-surface text-ink hover:border-line/90"
                  )}
                >
                  <span className="block font-serif text-sm">New In</span>
                  <span className="micro-label text-[9px] text-muted block mt-0.5">Fresh Studio Release</span>
                </Link>

                <Link
                  href={hrefFor({ sale: active.sale ? undefined : true })}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "p-3 border text-left transition-all",
                    active.sale
                      ? "border-caramel bg-caramel/10 text-cocoa"
                      : "border-line bg-surface text-ink hover:border-line/90"
                  )}
                >
                  <span className="block font-serif text-sm">Atelier Specials</span>
                  <span className="micro-label text-[9px] text-muted block mt-0.5">Curated Archive Pricing</span>
                </Link>
              </div>
            </div>

            <Separator />

            {/* Atelier Lines / Houses */}
            <div>
              <span className="micro-label text-ink/70 block mb-3">Atelier Line</span>
              <div className="space-y-1.5">
                {[
                  { slug: "bazzaro-joaillerie", name: "BAZZARO Joaillerie (Fine anti-tarnish stainless steel)" },
                  { slug: "bazzaro-studio", name: "BAZZARO Studio (Canvas Carry)" },
                ].map((house) => {
                  const isSelected = active.brand === house.slug;
                  return (
                    <Link
                      key={house.slug}
                      href={hrefFor({ brand: isSelected ? undefined : house.slug })}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between p-2.5 border text-xs transition-all",
                        isSelected
                          ? "border-cocoa bg-surface font-medium text-espresso"
                          : "border-line/60 bg-surface/50 text-ink/80 hover:border-cocoa/60"
                      )}
                    >
                      <span>{house.name}</span>
                      {isSelected && <Check className="h-3.5 w-3.5 text-cocoa" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <SheetFooter className="p-6 border-t border-line/60 bg-canvas/30 flex items-center justify-between">
          {activeCount > 0 ? (
            <Link
              href={basePath}
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-espresso transition-colors micro-label"
            >
              <RotateCcw className="h-3 w-3" />
              Reset All
            </Link>
          ) : (
            <span className="text-xs text-muted micro-label">No Filters Active</span>
          )}

          <Button
            variant="default"
            size="default"
            onClick={() => setOpen(false)}
            className="w-auto px-6"
          >
            Show {totalCount} Products
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
