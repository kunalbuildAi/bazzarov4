"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  LookbookInteractive,
  LookbookScene,
} from "@/components/lookbook/LookbookInteractive";
import { Sparkles, ArrowRight, ShoppingBag } from "lucide-react";

export function LookbookPageView({ scenes }: { scenes: LookbookScene[] }) {
  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="border-b border-line pt-10 pb-16 md:pt-16 md:pb-20 bg-surface/40">
        <Container>
          <Breadcrumbs items={[{ label: "The Lookbook Monograph" }]} />

          <div className="mt-8 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label mb-4">
              <Sparkles size={12} className="text-caramel" />
              <span>Chapter 06 · The Visual Monograph</span>
            </div>

            <h1 className="serif-display text-4xl sm:text-6xl md:text-7xl text-ink font-normal leading-[1.03]">
              The Haute Monograph
            </h1>

            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-5 max-w-2xl leading-relaxed">
              Vignettes captured on location in Paris, Jaipur, and New Delhi. 
              Discover how molten anti-tarnish stainless steel and architectural canvas live in motion. 
              Tap any hotspot on the frames to inspect and shop pieces directly.
            </p>

            <div className="flex flex-wrap items-center gap-6 mt-8 pt-6 border-t border-line/60 micro-label text-cocoa">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-caramel" />
                <span>4 Editorial Chapters</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-cocoa/50" />
                <span>Interactive Hotspots</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-cocoa/50" />
                <span>Paris &amp; Jaipur Archives</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-20">
        <LookbookInteractive scenes={scenes} />

        <section className="mt-24 p-8 sm:p-14 rounded-2xl bg-espresso text-ivory relative overflow-hidden border border-white/10 shadow-card">
          <div className="relative z-10 max-w-2xl">
            <span className="micro-label text-champagne block mb-2">
              BEYOND THE MONOGRAPH
            </span>
            <h3 className="serif-display text-3xl sm:text-4xl text-ivory font-normal leading-tight">
              Looking for a specific heirloom or bespoke corporate edition?
            </h3>
            <p className="font-editorial-serif text-lg text-ivory/75 mt-4 leading-relaxed">
              Explore our permanent jewelry edits, fine anti-tarnish stainless steel talismans, and heavyweight canvas carry with complimentary insured transit.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <Link
                href="/shop/"
                className="px-8 py-3.5 rounded-full bg-caramel text-ivory text-xs uppercase tracking-widest-plus hover:bg-champagne hover:text-espresso transition-all flex items-center gap-2 font-medium"
              >
                <ShoppingBag size={14} />
                <span>Explore All Creations</span>
              </Link>
              <Link
                href="/collections/"
                className="px-8 py-3.5 rounded-full border border-white/20 text-ivory text-xs uppercase tracking-widest-plus hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <span>Browse Curations</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
