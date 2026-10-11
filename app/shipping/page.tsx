import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ShieldCheck, Truck, RotateCcw, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Complimentary Shipping & Returns | BAZZARO",
  description:
    "Complimentary insured air transit across India, global delivery timelines, and our 14-day atelier exchange policy.",
};

export default function ShippingPage() {
  return (
    <div className="w-full bg-canvas text-ink py-10 md:py-16 min-h-screen">
      <Container className="max-w-4xl">
        <Breadcrumbs items={[{ label: "Shipping & Returns" }]} />

        <header className="mt-8 mb-12 pb-8 border-b border-line/60">
          <span className="micro-label text-caramel tracking-widest-plus">
            INSURED TRANSIT · 14-DAY ATELIER GUARANTEE
          </span>
          <h1 className="serif-display text-3xl sm:text-5xl text-espresso mt-2">
            Shipping &amp; Returns
          </h1>
          <p className="text-xs font-mono text-muted mt-3">
            Complimentary Insured Air Courier on All Domestic Commissions
          </p>
        </header>

        {/* 4 Feature Cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          <div className="p-5 border border-line bg-surface flex items-start gap-4">
            <Truck className="h-5 w-5 text-caramel shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-base text-espresso font-medium">Complimentary Air Express</h3>
              <p className="text-xs text-ink/70 mt-1">2–4 business days delivery across metros via BlueDart Apex Air.</p>
            </div>
          </div>

          <div className="p-5 border border-line bg-surface flex items-start gap-4">
            <ShieldCheck className="h-5 w-5 text-cocoa shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-base text-espresso font-medium">100% Insured Transit</h3>
              <p className="text-xs text-ink/70 mt-1">Every jewel and canvas carry edition is fully insured from studio to doorstep.</p>
            </div>
          </div>

          <div className="p-5 border border-line bg-surface flex items-start gap-4">
            <RotateCcw className="h-5 w-5 text-caramel shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-base text-espresso font-medium">14-Day Atelier Exchanges</h3>
              <p className="text-xs text-ink/70 mt-1">Hassle-free doorstep collection for unworn pieces in original wax packaging.</p>
            </div>
          </div>

          <div className="p-5 border border-line bg-surface flex items-start gap-4">
            <Clock className="h-5 w-5 text-cocoa shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-base text-espresso font-medium">Real-Time SMS &amp; WhatsApp</h3>
              <p className="text-xs text-ink/70 mt-1">Direct dispatch notifications with live airway bill tracking links.</p>
            </div>
          </div>
        </div>

        <div className="space-y-10 text-ink/80 text-sm leading-relaxed font-sans">
          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              1. Domestic Delivery Timelines
            </h2>
            <p>
              Orders are packaged in our Jaipur metallurgy salon or Mumbai studio within 24 to 48 hours of order confirmation. Pieces undergoing custom laser hallmarking or ring sizing require an additional 48 hours.
            </p>
            <ul className="list-disc pl-5 mt-3 space-y-1 text-ink/75">
              <li><strong>Mumbai, Delhi NCR, Bengaluru:</strong> 2 to 3 Business Days</li>
              <li><strong>Tier 1 &amp; Tier 2 State Capitals:</strong> 3 to 4 Business Days</li>
              <li><strong>Rest of India:</strong> 4 to 6 Business Days</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              2. Atelier Return &amp; Exchange Protocol
            </h2>
            <p>
              We want you to treasure your BAZZARO edition for life. If a piece does not suit you, request an exchange or credit within 14 days of delivery.
            </p>
            <p className="mt-2">
              To initiate a return, email <a href="mailto:concierge@bazzaro.com" className="text-cocoa underline">concierge@bazzaro.com</a> or message our WhatsApp desk with your Order ID. Our logistics team will arrange a complimentary insured courier pickup.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
