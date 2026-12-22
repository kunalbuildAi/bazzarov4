import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Clock, ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Guide } from "@/lib/types";

const ARTICLE_IMAGES: Record<string, string> = {
  "stainless-steel-pvd-care": "/images/monograph_candid.jpg", // slug: stainless-steel-pvd-care
  "lost-wax-casting-atelier": "/images/hero_model_2k.jpg",
  "bespoke-gifting-etiquette": "/images/gifting_diwali.jpg", // slug: bespoke-gifting-etiquette
  "how-to-style-a-tote-bag": "/images/tote_hero.jpg",
  "caring-for-canvas-totes": "/images/monograph_tote.jpg",
  "choosing-the-right-tote-size": "/images/moment_poster.jpg",
};

interface GuideDetailPageViewProps {
  guide: Guide;
}

export function GuideDetailPageView({ guide }: GuideDetailPageViewProps) {
  const heroImg = ARTICLE_IMAGES[guide.slug] || "/images/hero_model_2k.jpg";
  const topic = guide.slug + " " + guide.category.toLowerCase();
  const relatedCategory = /stainless|jewellery|earring|casting/.test(topic) ? { url: "/category/jewellery/", label: "Explore stainless steel earrings" }
    : /canvas|tote/.test(topic) ? { url: "/category/canvas/", label: "Explore canvas tote bags" }
    : { url: "/shop/", label: "Explore the collection" };

  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container className="max-w-4xl">
          <Breadcrumbs
            items={[{ label: "Journal", href: "/guides/" }, { label: guide.title }]}
          />

          <div className="mt-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-brand bg-caramel/10 border border-caramel/25 text-cocoa micro-label mb-4">
                            <span>{guide.category}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ink leading-[1.08]">
              {guide.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-sans tabular-nums text-cocoa pt-4 border-t border-line/60">
              <div className="flex items-center gap-1.5">
                <Clock size={12} className="text-caramel" />
                <span>{guide.readTime}</span>
              </div>
              <span>·</span>
              <span>
                Published{" "}
                {new Date(guide.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span>·</span>
              <span>Editorial Desk</span>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16 max-w-4xl">
        {/* Featured Image */}
        <div className="relative aspect-[16/9] rounded-brand overflow-hidden border border-line shadow-card mb-12 bg-surface">
          <Image
            src={heroImg}
            alt={guide.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 900px) 100vw, 900px"
          />
        </div>

        {/* Lead Excerpt */}
        <p className="font-serif text-2xl sm:text-3xl text-ink/85 italic leading-relaxed pb-8 border-b border-line">
          “{guide.excerpt}”
        </p>

        {/* Article Body */}
        <div className="mt-8 space-y-6 text-sm sm:text-base text-ink/80 font-sans leading-relaxed">
          {guide.content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <aside className="mt-10 rounded-brand border border-line bg-surface p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-ink">Put the guide into practice</h2>
          <p className="mt-2 text-sm text-ink/70">Compare the actual materials, dimensions and other details on each product page before buying.</p>
          <Link href={relatedCategory.url} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cocoa underline underline-offset-4">{relatedCategory.label}<ArrowUpRight size={14} aria-hidden="true" /></Link>
          <div className="mt-3 text-xs text-ink/70"><Link href="/shipping/" className="underline underline-offset-4">Delivery and exchange policy</Link></div>
        </aside>

        {/* Article Footer & Nav */}
        <div className="mt-16 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/guides/"
            className="inline-flex items-center gap-2 micro-label text-cocoa hover:text-espresso transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Journal Dispatches</span>
          </Link>

          <Link
            href="/shop/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-brand bg-espresso text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-colors"
          >
            <span>Explore Collections</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </Container>
    </div>
  );
}
