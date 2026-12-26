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
import { PdpSections } from "@/components/product/PdpSections";
import { TrustStrip } from "@/components/product/TrustStrip";
import { Reveal } from "@/components/motion/Reveal";
import { SizeGuideMount } from "@/components/product/SizeGuideMount";
import { StickyAddBar } from "@/components/product/StickyAddBar";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import { TrackView } from "@/components/product/TrackView";
import { NotifyMe } from "@/components/product/NotifyMe";
import { formatPrice } from "@/lib/format";
import { isInStock } from "@/lib/inventory";
import { Product, Category, SubCategory, Brand, Collection } from "@/lib/types";
import { galleryViewLabel } from "@/lib/productPhotos";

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
  breadcrumbItems: { label: string; href?: string }[];
}) {
  return (
    <div className="w-full bg-canvas text-ink py-8 md:py-12">
      <Container>
        <Breadcrumbs items={breadcrumbItems.slice(0, -1)} />

        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] gap-8 lg:gap-12 mt-6 md:mt-8 pdp-enter">
          <ProductGallery product={product} images={galleryImages} />

          <div className="lg:self-start bg-surface rounded-brand border border-line/60 px-5 sm:px-7 lg:px-9 pb-8">
            <div className="border-b border-line/70 py-6">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="mb-2 text-xs text-muted">
                    BAZZARO
                  </p>
                  <h1 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.03] tracking-tight text-ink font-medium">
                    {product.name}
                  </h1>
                </div>
                <WishlistButton
                  slug={product.slug}
                  className="shrink-0 border border-line bg-surface hover:border-brand-cocoa transition-colors"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <span className="font-sans text-[1.75rem] text-ink font-extrabold tracking-tight">
                  {formatPrice(product.price, product.currency)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <>
                    <span className="font-sans text-base text-muted line-through">
                      <span className="sr-only">MRP </span>
                      {formatPrice(product.compareAtPrice, product.currency)}
                    </span>
                    <span className="rounded bg-brand-tint px-2 py-1 font-sans text-xs font-bold leading-none text-brand">
                      {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}% OFF
                    </span>
                  </>
                )}
              </div>

              <p className="mt-1.5 text-xs text-muted">
                Inclusive of all taxes · Free delivery above ₹999
              </p>
            </div>

            <div className="py-6 md:py-7">
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-muted font-light">
                {product.description}
              </p>

              {bestFor.length > 0 && !product.copyReviewStatus && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {bestFor.slice(0, 3).map((item) => (
                    <span key={item} className="border border-line/80 bg-surface/60 px-3 py-1.5 micro-label text-micro text-muted">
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

            {product.sizes.length > 1 && <SizeGuideMount product={product} />}

            <div className="mt-5 border-y border-line/70 py-4">
              <TrustStrip />
            </div>

            {/* Enhanced Atelier Technical Specification Card (Salty Doubt-Eliminator Pattern) */}
            <div className="my-6 p-4 bg-surface/40 border border-line/80 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-line/50">
                <span className="text-micro uppercase tracking-widest text-brand-cocoa font-semibold">
                  Product specifications
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-1">
                <Fact
                  label="Core Material"
                  value={product.material ?? "Composition pending verification"}
                />
                {product.details.find((detail) => /\b\d+(?:\.\d+)?\s*g\b/i.test(detail)) && (
                  <Fact label="Weight &amp; feel" value={product.details.find((detail) => /\b\d+(?:\.\d+)?\s*g\b/i.test(detail))!} />
                )}
                <Fact
                  label="Dimensions"
                  value={product.copyReviewStatus === "image-mismatch" ? "Pending verification" : dimensions ?? product.dimensions ?? "See product details"}
                />
                {product.categorySlug === "jewellery" && (
                  <Fact label="Material care" value="Check suitability for metal sensitivities" />
                )}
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

        <div className="grid items-center lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] gap-8 lg:gap-14 mt-14 md:mt-20 border-y border-line/60 py-10 md:py-14">
          <div className="grid grid-cols-2 gap-3">
            {galleryImages.slice(1,3).map((src,index)=>(<figure key={src} className="bg-white p-3 rounded-brand border border-line/60 overflow-hidden"><div className="aspect-[4/5]"><img src={src} alt={`${product.name}, additional catalogue view ${index+2}`} loading="lazy" decoding="async" className="h-full w-full object-contain"/></div><figcaption className="text-xs text-muted mt-2">{galleryViewLabel(product.slug,src)}</figcaption></figure>))}
          </div>
          <div>
            <p className="micro-label text-brand-cocoa">BAZZARO · THE DETAILS</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl text-ink leading-tight">A closer look</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">Explore the design, measurements and care information before choosing your piece.</p>
            <PdpSections product={product} />
          </div>
        </div>

        {brand && (
          <div className="mt-12 grid md:grid-cols-[1fr_1fr] items-center gap-6 md:gap-12 bg-surface border border-line/60 rounded-brand overflow-hidden p-5 md:p-8">
            <figure className="bg-white rounded-brand overflow-hidden p-3"><div className="aspect-[4/3]"><img src={galleryImages[galleryImages.length-1]} alt={`${product.name}, catalogue detail`} loading="lazy" decoding="async" className="h-full w-full object-contain"/></div><figcaption className="text-xs text-muted mt-2">{galleryViewLabel(product.slug,galleryImages[galleryImages.length-1])}</figcaption></figure>
            <div><span className="micro-label text-brand-cocoa">BAZZARO</span><h2 className="font-serif text-3xl mt-3">Everyday style, thoughtfully chosen.</h2><p className="text-sm text-muted leading-relaxed mt-3">Explore our collection of jewellery and printed canvas carry. Consult each product's listed specifications and care information.</p><Link href={`/category/${product.categorySlug}/`} className="mt-5 inline-block micro-label text-brand-cocoa underline">Explore the collection →</Link></div>
          </div>
        )}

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
                
                <h2 className="font-serif text-2xl sm:text-3xl text-ink font-light tracking-wide">
                  You may also like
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
        <TrackView slug={product.slug} price={product.price} />
        <StickyAddBar product={product} image={galleryImages[0]} />
      </Container>
    </div>
  );
}
