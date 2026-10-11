import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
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
import { getProductsAsync, getProductAsync, getProductsByCategoryAsync } from "@/lib/data/products";
import { getCategory, getSubCategory } from "@/lib/data/categories";
import { getBrand } from "@/lib/data/brands";
import { collections } from "@/lib/data/collections";
import { productImages } from "@/lib/images";
import { productJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { deriveBestFor } from "@/lib/bestFor";
import { ReviewList } from "@/components/product/ReviewList";
import { reviewsFor, seedRating } from "@/lib/data/reviews";
import { isInStock } from "@/lib/inventory";
import { NotifyMe } from "@/components/product/NotifyMe";
import { formatPrice } from "@/lib/format";


export async function generateStaticParams() {
  const list = await getProductsAsync();
  return list.map((p) => ({ productName: p.slug }));
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bazzaro.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ productName: string }>;
}): Promise<Metadata> {
  const { productName } = await params;
  const product = await getProductAsync(productName);
  if (!product) return {};

  const images = productImages(product.slug);
  const primaryImage = images[0] ? (images[0].startsWith("http") ? images[0] : `${SITE_URL}${images[0]}`) : `${SITE_URL}/icon.svg`;
  const canonicalUrl = `${SITE_URL}/product/${product.slug}/`;
  const title = product.seoTitle || `${product.name} | BAZZARO`;
  const description = product.seoDescription || product.description;

  return {
    title: { absolute: title },
    description,
    keywords: product.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "BAZZARO",
      images: [
        {
          url: primaryImage,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [primaryImage],
    },
  };
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">{label}</span>
      <p className="text-sm text-ink/80 mt-1">{value}</p>
    </div>
  );
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ productName: string }>;
}) {
  const { productName } = await params;
  const product = await getProductAsync(productName);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const subCategory = getSubCategory(product.categorySlug, product.subCategorySlug);
  const brand = getBrand(product.brandSlug);

  const related = (await getProductsByCategoryAsync(product.categorySlug, product.subCategorySlug)).filter(
    (p) => p.slug !== product.slug
  );

  const galleryImages = productImages(product.slug);

  // Server-resolved image URLs for the recently-viewed grid (client component).
  const allProducts = await getProductsAsync();
  const recentImageSrcBySlug = Object.fromEntries(
    allProducts.map((p) => [p.slug, productImages(p.slug)[0] ?? null])
  );

  // Facts from real product data.
  const dimensions =
    product.details.find((d) => /×/.test(d)) ?? subCategory?.description ?? null;
  const sizing = product.sizes.length > 1 ? product.sizes.join(" / ") : "One size";
  const productCollections = collections.filter((c) =>
    c.productSlugs.includes(product.slug)
  );
  const bestFor = product.bestFor?.length ? product.bestFor : deriveBestFor(product);
  const productReviews = reviewsFor(product.slug);
  const seed = seedRating(product.slug);
  const rating = product.rating ?? seed.rating;
  const reviewCount =
    product.reviewCount ?? (productReviews.length || seed.reviewCount);

  const breadcrumbItems = [
    { label: "Categories", href: "/categories/" },
    ...(category ? [{ label: category.name, href: `/category/${category.slug}/` }] : []),
    ...(subCategory
      ? [
          {
            label: subCategory.name,
            href: `/category/${product.categorySlug}/${product.subCategorySlug}/`,
          },
        ]
      : []),
    { label: product.name, href: `/product/${product.slug}/` },
  ];

  return (
    <div className="w-full bg-canvas text-ink py-8 md:py-12">
      <Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productJsonLd({ product, image: galleryImages })),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd(breadcrumbItems)),
          }}
        />
        <Breadcrumbs items={breadcrumbItems.slice(0, -1)} />

        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] gap-10 lg:gap-16 mt-6 md:mt-8">
          <ProductGallery product={product} images={galleryImages} />

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="border-y border-line/70 py-6">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-brand-caramel text-xs">✦</span>
                    <p className="micro-label text-brand-cocoa font-medium tracking-[0.22em]">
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
                <span className="font-serif text-3xl text-ink font-medium tracking-tight">
                  {formatPrice(product.price, product.currency)}
                </span>
                {product.compareAtPrice && (
                  <span className="font-serif text-sm text-muted/60 line-through">
                    {formatPrice(product.compareAtPrice, product.currency)}
                  </span>
                )}
                <RatingRow rating={rating} reviewCount={reviewCount} className="ml-auto" />
              </div>

              {(product.isNew || product.isSale) && (
                <div className="flex gap-2 mt-4">
                  {product.isNew && (
                    <span className="micro-label bg-surface px-2.5 py-1 text-[9px] text-ink border border-line shadow-xs">
                      New Drop
                    </span>
                  )}
                  {product.isSale && (
                    <span className="micro-label bg-brand-caramel px-2.5 py-1 text-[9px] text-ivory border border-brand-caramel shadow-xs">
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

            {/* Pairs Well With / Accessories Cross-Sell */}
            <ProductAddons product={product} />

            {product.sizes.length > 1 && <SizeGuideMount product={product} />}

            <div className="mt-5 border-y border-line/70 py-4">
              <TrustStrip />
            </div>

            <div className="grid grid-cols-3 gap-4 py-5 border-b border-line/50">
              <Fact label="Material" value={category?.name ?? product.categorySlug} />
              <Fact label="Dimensions" value={dimensions ?? "—"} />
              <Fact label="Sizing" value={sizing} />
            </div>

            {productCollections.length > 0 && (
              <p className="pt-4 micro-label text-muted">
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
