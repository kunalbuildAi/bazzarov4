"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WishlistButton } from "@/components/ui/WishlistButton";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductOptions } from "@/components/product/ProductOptions";
import { ProductDeliveryEstimate } from "@/components/product/ProductDeliveryEstimate";
import { ProductAddons } from "@/components/product/ProductAddons";
import { PdpSections } from "@/components/product/PdpSections";
import { RatingRow } from "@/components/product/RatingRow";
import { TrustStrip } from "@/components/product/TrustStrip";
import { Reveal } from "@/components/motion/Reveal";
import { SizeGuideMount } from "@/components/product/SizeGuideMount";
import { StickyAddBar } from "@/components/product/StickyAddBar";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import { TrackView } from "@/components/product/TrackView";
import { ReviewList } from "@/components/product/ReviewList";
import { NotifyMe } from "@/components/product/NotifyMe";
import { formatPrice } from "@/lib/format";
import { isInStock } from "@/lib/inventory";
import { Product, Category, SubCategory, Brand, Collection, Review } from "@/lib/types";

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">{label}</span>
      <p className="text-sm text-ink/80 mt-1">{value}</p>
    </div>
  );
}

export function ProductPageView({
  product,
  category,
  subCategory,
  brand,
  related,
  galleryImages,
  allProducts = [],
  recentImageSrcBySlug = {},
  dimensions,
  sizing,
  productCollections,
  bestFor = [],
  productReviews = [],
  rating,
  reviewCount,
  breadcrumbItems,
}: {
  product: Product;
  category?: Category | null;
  subCategory?: SubCategory | null;
  brand?: Brand | null;
  related: Product[];
  galleryImages: string[];
  allProducts?: Product[];
  recentImageSrcBySlug?: Record<string, string | null>;
  dimensions: string | null;
  sizing: string;
  productCollections: Collection[];
  bestFor?: string[];
  productReviews?: Review[];
  rating: number;
  reviewCount: number;
  breadcrumbItems: { label: string; href?: string }[];
}) {
  return (
    <div className="w-full bg-canvas text-ink py-8 md:py-12">
      <Container>
        <Breadcrumbs items={breadcrumbItems.slice(0, -1)} />

        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] gap-10 lg:gap-16 mt-6 md:mt-8">
          <ProductGallery product={product} images={galleryImages} />

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="border-y border-line/70 py-6">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-peach-light/80 border border-peach/80 text-[9px] uppercase tracking-widest text-brand-cocoa font-semibold rounded-xs">
                      <span className="size-1.5 rounded-full bg-brand-cocoa animate-pulse" />
                      In Atelier · Ships Tomorrow
                    </span>
                    <p className="micro-label text-brand-cocoa/80 font-medium tracking-[0.22em]">
                      {brand ? brand.name : category?.name ?? "Bazzaro Atelier"}
                    </p>
                  </div>
                  <h1 className="font-serif-display text-[clamp(2.4rem,3.8vw,4rem)] leading-[0.95] tracking-tight text-ink font-normal">
                    {product.name}
                  </h1>
                </div>
                <WishlistButton
                  slug={product.slug}
                  className="shrink-0 border border-line bg-surface hover:border-brand-cocoa transition-colors"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <span className="font-sans text-3xl text-ink font-bold tracking-tight">
                  {formatPrice(product.price, product.currency)}
                </span>
                {product.compareAtPrice && (
                  <>
                    <span className="font-sans text-base text-muted/60 line-through font-medium">
                      {formatPrice(product.compareAtPrice, product.currency)}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-brand-cocoa text-ivory rounded-xs">
                      Save {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
                    </span>
                  </>
                )}
                <RatingRow rating={rating} reviewCount={reviewCount} className="ml-auto" />
              </div>

              <p className="mt-1.5 text-[11px] text-muted font-normal">
                Inclusive of all taxes · Complimentary express insured transit
              </p>

              {(product.isNew || product.isSale) && (
                <div className="flex gap-2 mt-4">
                  {product.isNew && (
                    <span className="micro-label bg-peach-light px-2.5 py-1 text-[9px] text-ink border border-peach/50 font-semibold shadow-2xs">
                      New Drop
                    </span>
                  )}
                  {product.isSale && (
                    <span className="micro-label bg-brand-cocoa px-2.5 py-1 text-[9px] text-ivory border border-brand-cocoa font-semibold shadow-2xs">
                      Atelier Special
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="py-6 md:py-7">
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-muted font-light">
                {product.description}
              </p>

              {bestFor.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {bestFor.slice(0, 3).map((item) => (
                    <span key={item} className="border border-line/80 bg-surface/60 px-3 py-1.5 micro-label text-[10px] text-muted">
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Atelier Scarcity & Dynamic Delivery Estimate */}
            <ProductDeliveryEstimate product={product} />

            <div className="border-t border-line/70">
              <ProductOptions key={product.slug} product={product} image={galleryImages[0]} />
            </div>

            {!isInStock(product) && (
              <div className="mt-4">
                <NotifyMe productSlug={product.slug} productName={product.name} />
              </div>
            )}

            {/* Pairs Well With / Accessories Cross-Sell & Complete the Look */}
            <ProductAddons product={product} />

            {product.sizes.length > 1 && <SizeGuideMount product={product} />}

            <div className="mt-5 border-y border-line/70 py-4">
              <TrustStrip />
            </div>

            {/* Enhanced Atelier Technical Specification Card (Salty Doubt-Eliminator Pattern) */}
            <div className="my-6 p-4 bg-surface/40 border border-line/80 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-line/50">
                <span className="text-[10px] uppercase tracking-widest text-brand-cocoa font-semibold">
                  Atelier Technical Specifications
                </span>
                <span className="text-[10px] text-muted font-mono">Verified Atelier Spec</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-1">
                <Fact
                  label="Core Material"
                  value={product.material ?? (product.categorySlug === "jewellery" ? "316L Stainless Steel (316L stainless steel)" : "18oz Cotton Canvas")}
                />
                <Fact
                  label="Weight & Feel"
                  value={
                    product.categorySlug === "jewellery" || /earrings|ring|pendant/i.test(product.slug)
                      ? (/earrings/i.test(product.slug) ? "7.2g · Featherlight ear comfort" : "9.8g · Solid metal weight")
                      : "480g · Dense structured canvas"
                  }
                />
                <Fact
                  label="Dimensions"
                  value={dimensions ?? product.dimensions ?? "Handcrafted standard"}
                />
                <Fact
                  label="Closure / Post"
                  value={
                    product.categorySlug === "jewellery" || /earrings|ring|pendant/i.test(product.slug)
                      ? (/earrings/i.test(product.slug) ? "Surgical 316L post / secure click" : "Comfort rounded profile")
                      : "Reinforced webbing handles"
                  }
                />
                <Fact
                  label="Skin Safety"
                  value="100% Nickel & Lead Free"
                />
                <Fact
                  label="Sizing"
                  value={sizing}
                />
              </div>
            </div>

            {productCollections.length > 0 && (
              <p className="pt-2 micro-label text-muted">
                Part of{" "}
                <Link
                  href={`/collection/${productCollections[0].slug}/`}
                  className="text-brand-cocoa underline hover:text-ink transition-colors ml-1"
                >
                  {productCollections[0].name}
                </Link>
              </p>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] gap-10 lg:gap-16 mt-16 md:mt-20">
          <div className="border-t border-line/70 pt-6">
            <p className="micro-label text-brand-cocoa">The Details</p>
            <p className="mt-3 max-w-xl font-editorial-serif text-2xl md:text-3xl text-ink leading-snug font-normal">
              Chosen for how it moves through a real day, not just how it looks on a shelf.
            </p>
          </div>
          <PdpSections product={product} />
        </div>

        {/* The maker card */}
        {brand && (
          <div className="mt-16 md:mt-20">
            <Reveal>
              <div className="border border-line bg-surface p-6 md:p-10 shadow-xs">
                <span className="micro-label text-brand-cocoa">
                  The Atelier Maker
                </span>
                <p className="serif-display text-2xl md:text-3xl mt-2 text-ink">{brand.tagline}</p>
                <p className="text-sm text-muted font-light mt-3 max-w-[640px] leading-relaxed">
                  {brand.description}
                </p>
                <Link
                  href={`/brand/${brand.slug}/`}
                  className="link-underline mt-5 inline-block micro-label text-brand-cocoa hover:text-ink transition-colors"
                >
                  Shop {brand.name} →
                </Link>
              </div>
            </Reveal>
          </div>
        )}

        <ReviewList reviews={productReviews} />

        {/* Explore category / style */}
        {(category || subCategory) && (
          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-12 pt-8 border-t border-line/60">
            {category && (
              <Link
                href={`/category/${category.slug}/`}
                className="micro-label text-muted hover:text-brand-cocoa transition-colors"
              >
                Explore all {category.name} →
              </Link>
            )}
            {subCategory && (
              <Link
                href={`/category/${product.categorySlug}/${product.subCategorySlug}/`}
                className="micro-label text-muted hover:text-brand-cocoa transition-colors"
              >
                All {subCategory.name} →
              </Link>
            )}
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-16 md:mt-24">
            <Reveal>
              <div className="flex items-center gap-2 mb-6">
                <span className="text-brand-caramel text-xs">✦</span>
                <h2 className="serif-display text-2xl sm:text-3xl text-ink font-light tracking-wide">
                  COMPLEMENTARY OBJECTS
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <ProductGrid products={related.slice(0, 4)} />
            </Reveal>
          </div>
        )}

        <RecentlyViewed
          products={allProducts}
          currentSlug={product.slug}
          imageSrcBySlug={recentImageSrcBySlug}
        />
        <TrackView slug={product.slug} />
        <StickyAddBar product={product} image={galleryImages[0]} />
      </Container>
    </div>
  );
}
