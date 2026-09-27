import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { HeroSlider } from "@/components/home/HeroSlider";
import { MarqueeBand } from "@/components/home/MarqueeBand";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { WhyBazzaro } from "@/components/home/WhyBazzaro";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { JournalSection } from "@/components/home/JournalSection";
import { TestimonialsUgc } from "@/components/home/TestimonialsUgc";
import { ReelsSection } from "@/components/home/ReelsSection";
import { SustainabilityTeaser } from "@/components/home/SustainabilityTeaser";
import { NewsletterLeadMagnet } from "@/components/home/NewsletterLeadMagnet";
import { Reveal } from "@/components/motion/Reveal";
import { getCollection, getCollectionAsync } from "@/lib/data/collections";
import { getProductsAsync } from "@/lib/data/products";
import { ArrowUpRight } from "lucide-react";

export default async function Home() {
  const products = await getProductsAsync();
  const newArrivalsCol = (await getCollectionAsync("new-arrivals")) ?? getCollection("new-arrivals");
  const bestSellersCol = (await getCollectionAsync("best-sellers")) ?? getCollection("best-sellers");

  // Curated product resolution with foolproof fallbacks
  const resolvedNewArrivals = (newArrivalsCol?.productSlugs ?? [])
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const newArrivals = (
    resolvedNewArrivals.length >= 4 ? resolvedNewArrivals : products.slice(0, 6)
  ).slice(0, 6);

  const resolvedBestSellers = (bestSellersCol?.productSlugs ?? [])
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const bestSellers = (
    resolvedBestSellers.length >= 4
      ? resolvedBestSellers
      : products.slice(6, 14)
  ).slice(0, 8);

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* ============================================================
          SECTION 1: HERO
      ============================================================ */}
      <section aria-label="Hero Showcase">
        <HeroSlider />
        <MarqueeBand />
      </section>

      {/* ============================================================
          SECTION 2: NEW ARRIVALS
      ============================================================ */}
      <section aria-labelledby="heading-new-arrivals">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <span className="text-[11px] uppercase tracking-widest-plus text-red font-medium">
                Latest Additions
              </span>
              <h2
                id="heading-new-arrivals"
                className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink mt-2 tracking-tight"
              >
                New Arrivals
              </h2>
            </div>
            <Link
              href="/collections/new-arrivals"
              className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest-plus text-ink hover:text-red transition-colors link-underline self-start sm:self-auto"
            >
              <span>View all new arrivals</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <Reveal>
            <ProductGrid products={newArrivals} />
          </Reveal>
        </Container>
      </section>

      {/* ============================================================
          SECTION 3: BEST SELLERS
      ============================================================ */}
      <section aria-labelledby="heading-best-sellers">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <span className="text-[11px] uppercase tracking-widest-plus text-red font-medium">
                Client Favorites
              </span>
              <h2
                id="heading-best-sellers"
                className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink mt-2 tracking-tight"
              >
                Best Sellers
              </h2>
            </div>
            <Link
              href="/collections/best-sellers"
              className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest-plus text-ink hover:text-red transition-colors link-underline self-start sm:self-auto"
            >
              <span>Shop all best sellers</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <Reveal delay={100}>
            <ProductGrid products={bestSellers} />
          </Reveal>
        </Container>
      </section>

      {/* ============================================================
          SECTION 4: SHOP BY CATEGORY (SEO & Internal Linking)
      ============================================================ */}
      <section aria-labelledby="heading-shop-by-category">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-[11px] uppercase tracking-widest-plus text-red font-medium">
              Curated Silhouettes
            </span>
            <h2
              id="heading-shop-by-category"
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink mt-2 tracking-tight"
            >
              Shop by Category
            </h2>
            <p className="mt-3 text-sm text-ink/70 max-w-lg mx-auto leading-relaxed">
              Explore purpose-built silhouettes engineered from heavyweight canvas, Italian calfskin, and technical nylon.
            </p>
          </div>
          <Reveal>
            <CategoryGrid />
          </Reveal>
        </Container>
      </section>

      {/* ============================================================
          SECTION 5: WHY CHOOSE BAZZARO (Trust & Conversion)
      ============================================================ */}
      <section aria-labelledby="heading-why-bazzaro">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-[11px] uppercase tracking-widest-plus text-red font-medium">
              The Standard of Craft
            </span>
            <h2
              id="heading-why-bazzaro"
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink mt-2 tracking-tight"
            >
              Why Bazzaro?
            </h2>
            <p className="mt-3 text-sm text-ink/70 max-w-lg mx-auto leading-relaxed">
              Every design decision is made around longevity, tactile pleasure, and environmental accountability.
            </p>
          </div>
          <Reveal delay={100}>
            <WhyBazzaro />
          </Reveal>
        </Container>
      </section>

      {/* ============================================================
          SECTION 6: FEATURED COLLECTIONS
      ============================================================ */}
      <section aria-labelledby="heading-our-collections">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <span className="text-[11px] uppercase tracking-widest-plus text-red font-medium">
                Curated Edits
              </span>
              <h2
                id="heading-our-collections"
                className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink mt-2 tracking-tight"
              >
                Our Collections
              </h2>
            </div>
            <Link
              href="/collections"
              className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest-plus text-ink hover:text-red transition-colors link-underline self-start sm:self-auto"
            >
              <span>View all collections</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <Reveal>
            <FeaturedCollections />
          </Reveal>
        </Container>
      </section>

      {/* ============================================================
          SECTION 7: JOURNAL / STORIES (Content SEO)
      ============================================================ */}
      <section aria-labelledby="heading-journal">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <span className="text-[11px] uppercase tracking-widest-plus text-red font-medium">
                Stories &amp; Care
              </span>
              <h2
                id="heading-journal"
                className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink mt-2 tracking-tight"
              >
                Journal
              </h2>
            </div>
            <Link
              href="/guides"
              className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest-plus text-ink hover:text-red transition-colors link-underline self-start sm:self-auto"
            >
              <span>Explore all stories</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <Reveal delay={100}>
            <JournalSection />
          </Reveal>
        </Container>
      </section>

      {/* ============================================================
          SECTION 8: REELS & STORIES (Watch & Shop)
      ============================================================ */}
      <section aria-labelledby="heading-studio-reels">
        <Container>
          <Reveal>
            <ReelsSection />
          </Reveal>
        </Container>
      </section>

      {/* ============================================================
          SECTION 9: TESTIMONIALS + UGC
      ============================================================ */}
      <section aria-labelledby="heading-loved-community">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-[11px] uppercase tracking-widest-plus text-red font-medium">
              Community Voices
            </span>
            <h2
              id="heading-loved-community"
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-ink mt-2 tracking-tight"
            >
              Loved by the Community
            </h2>
            <p className="mt-3 text-sm text-ink/70 max-w-lg mx-auto leading-relaxed">
              Carried daily across 40+ countries. Real reviews from verified owners who value longevity.
            </p>
          </div>
          <Reveal>
            <TestimonialsUgc />
          </Reveal>
        </Container>
      </section>

      {/* ============================================================
          SECTION 10: SUSTAINABILITY / OUR VALUES
      ============================================================ */}
      <section aria-labelledby="heading-crafted-purpose">
        <Container>
          <Reveal delay={100}>
            <SustainabilityTeaser />
          </Reveal>
        </Container>
      </section>

      {/* ============================================================
          SECTION 11: FINAL CTA + NEWSLETTER
      ============================================================ */}
      <section aria-label="Newsletter Signup">
        <Container>
          <Reveal>
            <NewsletterLeadMagnet />
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
