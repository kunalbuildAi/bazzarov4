import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Service & Atelier Conditions | BAZZARO",
  description:
    "Terms of purchase, hallmarking authenticity guarantees, and limited edition commission guidelines at BAZZARO.",
};

export default function TermsPage() {
  return (
    <div className="w-full bg-canvas text-ink py-10 md:py-16 min-h-screen">
      <Container className="max-w-4xl">
        <Breadcrumbs items={[{ label: "Terms of Service" }]} />

        <header className="mt-8 mb-12 pb-8 border-b border-line/60">
          <span className="micro-label text-caramel tracking-widest-plus">
            ATELIER AGREEMENT · CONDITIONAL STANDARDS
          </span>
          <h1 className="serif-display text-3xl sm:text-5xl text-espresso mt-2">
            Terms of Service
          </h1>
          <p className="text-xs font-mono text-muted mt-3">
            Published: 2026 Edition · Governed by Laws of India
          </p>
        </header>

        <div className="prose prose-stone max-w-none space-y-10 text-ink/80 text-sm leading-relaxed font-sans">
          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              1. Atelier Nature of Creations
            </h2>
            <p>
              Each BAZZARO joaillerie piece and canvas carry item is handcrafted in deliberate, numbered batches. Due to organic lost-wax cast metallurgy, slight variations in texture, satin lustre, and molten contours are hallmarks of authentic artisan fabrication, not factory flaws.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              2. Hallmark &amp; Material Certification
            </h2>
            <p>
              All BAZZARO anti-tarnish stainless steel joaillerie is cast over certified 316L surgical stainless steel cores with 18-karat PVD titanium-gold vacuum plating. Every precious edition is inspected, laser-hallmarked, and accompanied by a signed Certificate of Provenance. Canvas editions are engineered with 100% heavyweight 18oz GOTS-certified organic cotton duck.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              3. Pricing, Taxes &amp; Currency
            </h2>
            <p>
              All prices shown on the Indian storefront are stated in Indian Rupees (₹ INR) and include statutory GST taxes. BAZZARO reserves the right to modify edition pricing or withdraw archival series upon batch exhaustion.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              4. Bespoke &amp; Custom Orders
            </h2>
            <p>
              Commissions featuring personalized initials, custom metal purity adjustments, or bespoke wedding favors are handcrafted specifically to client specifications and are non-cancellable once casting begins.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
