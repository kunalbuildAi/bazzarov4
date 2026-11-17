import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function TermsPageView() {
  return (
    <div className="w-full bg-canvas text-ink py-10 md:py-16 min-h-screen">
      <Container className="max-w-4xl">
        <Breadcrumbs items={[{ label: "Terms of Service" }]} />

        <header className="mt-8 mb-12 pb-8 border-b border-line/60">
          <span className="micro-label text-caramel tracking-widest-plus">
            ATELIER AGREEMENT · CONDITIONAL STANDARDS
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-espresso mt-2">
            Terms of Service
          </h1>
          <p className="text-xs font-sans tabular-nums text-muted mt-3">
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
              All BAZZARO anti-tarnish joaillerie is crafted from certified surgical 316L stainless steel, hypoallergenic, waterproof, and finished to a permanent mirror or hammered polish. Every precious edition is inspected, laser-hallmarked, and accompanied by a signed Certificate of Provenance. Canvas editions are engineered with 100% heavyweight 18oz GOTS-certified organic cotton duck.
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
              4. Custom &amp; Made-to-Order Commissions
            </h2>
            <p>
              Commissions featuring personalized initials, custom metal purity adjustments, or custom wedding favors are handcrafted specifically to client specifications and are non-cancellable once casting begins.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
