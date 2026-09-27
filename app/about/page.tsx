import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind BAZZARO — one product, done properly: the tote bag.",
};

export default function AboutPage() {
  return (
    <div>
      <PlaceholderImage
        label="BAZZARO Studio"
        tone="black"
        aspect="wide"
        rounded={false}
        className="!aspect-[16/9]"
      />

      <Container className="py-14 md:py-20 max-w-[760px]">
        <Breadcrumbs items={[{ label: "About" }]} />

        <h1 className="font-display text-3xl md:text-5xl mt-6 leading-tight">
          Art You Carry, Every Day
        </h1>

        <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-ink/80">
          <p>
            BAZZARO was founded on a simple conviction: everyday utility bags should be durable, beautiful, and accessible. Instead of mass-produced synthetic totes destined for landfills, we craft heavyweight 100% cotton canvas totes screenprinted with studio artwork.
          </p>
          <p>
            Our in-house design studio — BAZZARO Studio — collaborates with independent illustrators to create distinctive botanical studies, dynamic anime panels, and mindful graphic statements. Every piece is screenprinted in small batches using non-toxic, eco-conscious pigments.
          </p>
          <p>
            We believe honest pricing is part of great design. By delivering directly to you with zero retail markups or middleman fees, every tote bag is ₹600 flat (compare at ₹1,200). Generous 38 × 40 cm volume, reinforced box-X stitching, and comfortable shoulder straps designed for real life.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 mt-16 pt-10 border-t border-line">
          <div>
            <span className="font-display text-3xl">100%</span>
            <p className="text-[11px] uppercase tracking-widest-plus text-ink/60 mt-2">
              Cotton Duck Canvas
            </p>
          </div>
          <div>
            <span className="font-display text-3xl">₹600</span>
            <p className="text-[11px] uppercase tracking-widest-plus text-ink/60 mt-2">
              Direct Studio Pricing
            </p>
          </div>
          <div>
            <span className="font-display text-3xl">17</span>
            <p className="text-[11px] uppercase tracking-widest-plus text-ink/60 mt-2">
              Studio Art Editions
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
