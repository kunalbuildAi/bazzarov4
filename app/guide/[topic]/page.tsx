import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { guides, getGuide } from "@/lib/data/guides";
import { Sparkles, Clock, ArrowLeft, ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return guides.map((g) => ({ topic: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string }>;
}): Promise<Metadata> {
  const { topic } = await params;
  const guide = getGuide(topic);
  if (!guide) return {};
  return {
    title: `${guide.title} — L'Atelier Journal | BAZZARO`,
    description: guide.excerpt,
  };
}

const ARTICLE_IMAGES: Record<string, string> = {
  "anti-tarnish stainless steel-care-preservation": "/images/monograph_candid.jpg",
  "lost-wax-casting-atelier": "/images/hero_model_2k.jpg",
  "bespoke-gifting-etiquette": "/images/gifting_diwali.jpg",
  "how-to-style-a-tote-bag": "/images/tote_hero.jpg",
  "caring-for-canvas-totes": "/images/monograph_tote.jpg",
  "choosing-the-right-tote-size": "/images/moment_poster.jpg",
};

export default async function GuidePage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  const guide = getGuide(topic);
  if (!guide) notFound();

  const heroImg = ARTICLE_IMAGES[guide.slug] || "/images/hero_model_2k.jpg";

  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container className="max-w-4xl">
          <Breadcrumbs
            items={[{ label: "Journal", href: "/guides/" }, { label: guide.title }]}
          />

          <div className="mt-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label mb-4">
              <Sparkles size={11} className="text-caramel" />
              <span>{guide.category}</span>
            </div>

            <h1 className="serif-display text-3xl sm:text-5xl md:text-6xl text-ink leading-[1.08]">
              {guide.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-cocoa pt-4 border-t border-line/60">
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
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-line shadow-card mb-12 bg-surface">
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
        <p className="font-editorial-serif text-2xl sm:text-3xl text-ink/85 italic leading-relaxed pb-8 border-b border-line">
          “{guide.excerpt}”
        </p>

        {/* Article Body */}
        <div className="mt-8 space-y-6 text-sm sm:text-base text-ink/80 font-sans leading-relaxed">
          {guide.content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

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
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-colors"
          >
            <span>Explore Collections</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </Container>
    </div>
  );
}
