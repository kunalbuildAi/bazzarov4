import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { guides } from "@/lib/data/guides";
import { Sparkles, Clock, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "L'Atelier Journal & Guides — BAZZARO",
  description:
    "Metallurgical insights, 18K PVD gold stainless steel preservation, styling notes, and material archives from the BAZZARO editorial desk.",
};

const ARTICLE_IMAGES: Record<string, string> = {
  "anti-tarnish stainless steel-care-preservation": "/images/monograph_candid.jpg",
  "lost-wax-casting-atelier": "/images/hero_model_2k.jpg",
  "bespoke-gifting-etiquette": "/images/gifting_diwali.jpg",
  "how-to-style-a-tote-bag": "/images/tote_hero.jpg",
  "caring-for-canvas-totes": "/images/monograph_tote.jpg",
  "choosing-the-right-tote-size": "/images/moment_poster.jpg",
};

export default function GuidesPage() {
  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "L'Atelier Journal" }]} />

          <div className="mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
              <Sparkles size={11} className="text-caramel" />
              <span>Editorial Journal</span>
            </div>
            <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight">
              L&apos;Atelier Journal
            </h1>
            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
              Dispatches on 18K PVD gold stainless steel metallurgy, archival canvas engineering, and thoughtful everyday rituals.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {guides.map((guide, i) => {
            const imgSrc = ARTICLE_IMAGES[guide.slug] || "/images/hero_model_2k.jpg";
            return (
              <Reveal key={guide.slug} delay={i * 70}>
                <Link
                  href={`/guide/${guide.slug}/`}
                  className="group block bg-surface rounded-2xl overflow-hidden border border-line shadow-card hover:shadow-card-hover hover:border-caramel/40 transition-all duration-300 flex flex-col h-full"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-canvas">
                    <Image
                      src={imgSrc}
                      alt={guide.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <span className="absolute bottom-3.5 left-4 text-ivory micro-label text-[10px] tracking-widest">
                      {guide.category}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-cocoa font-mono mb-2">
                        <Clock size={12} className="text-caramel" />
                        <span>{guide.readTime}</span>
                        <span>·</span>
                        <span>
                          {new Date(guide.publishedAt).toLocaleDateString("en-US", {
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <h2 className="serif-display text-xl text-ink group-hover:text-cocoa transition-colors leading-snug">
                        {guide.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-ink/70 mt-3 font-sans leading-relaxed">
                        {guide.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-line/60 flex items-center justify-between text-xs text-cocoa">
                      <span className="micro-label text-[10px]">Read Dispatch</span>
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
