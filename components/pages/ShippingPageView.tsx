import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ShieldCheck, Truck, RotateCcw, Clock } from "lucide-react";

export function ShippingPageView() {
  return (
    <div className="w-full bg-canvas text-ink py-10 md:py-16 min-h-screen">
      <Container className="max-w-4xl">
        <Breadcrumbs items={[{ label: "Shipping & Returns" }]} />

        <header className="mt-8 mb-12 pb-8 border-b border-line/60">
          <span className="micro-label text-caramel tracking-widest-plus">
            DELIVERY · 7-DAY EXCHANGE OR STORE CREDIT
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-espresso mt-2">
            Shipping &amp; Returns
          </h1>
          <p className="text-xs font-sans text-muted mt-3">
            For serviceable addresses in India, delivery is free above ₹999. ₹99 shipping at ₹999 or below.
          </p>
        </header>

        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          <div className="p-5 border border-line bg-surface flex items-start gap-4">
            <Truck className="h-5 w-5 text-caramel shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-lg text-espresso font-medium">Check delivery availability</h3>
              <p className="text-xs text-ink/70 mt-1">Delivery availability and timing are not yet verified; contact us before planning a purchase.</p>
            </div>
          </div>

          <div className="p-5 border border-line bg-surface flex items-start gap-4">
            <ShieldCheck className="h-5 w-5 text-cocoa shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-lg text-espresso font-medium">Delivery details</h3>
              <p className="text-xs text-ink/70 mt-1">Courier, transit coverage and packaging details need confirmation for your order.</p>
            </div>
          </div>

          <div className="p-5 border border-line bg-surface flex items-start gap-4">
            <RotateCcw className="h-5 w-5 text-caramel shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-lg text-espresso font-medium">7-day exchanges or store credit</h3>
              <p className="text-xs text-ink/70 mt-1">Unworn jewellery and unused totes in original packaging with tags intact are eligible.</p>
            </div>
          </div>

          <div className="p-5 border border-line bg-surface flex items-start gap-4">
            <Clock className="h-5 w-5 text-cocoa shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-lg text-espresso font-medium">Order updates</h3>
              <p className="text-xs text-ink/70 mt-1">For an existing order, email hello@bazzaro.in with your order reference to ask about its status.</p>
            </div>
          </div>
        </div>

        <div className="space-y-10 text-ink/80 text-sm leading-relaxed font-sans">
          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              1. Domestic delivery
            </h2>
            <p>
              Online checkout is temporarily paused. Please confirm delivery serviceability, estimated dispatch and arrival dates for your destination, and any packaging requirements by email before planning a purchase.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              2. Exchange &amp; store credit
            </h2>
            <p>
              We want you to treasure your BAZZARO edition for life. If a piece does not suit you, request an exchange or store credit within 7 days of delivery.
            </p>
            <p className="mt-2">
              To request an exchange or store credit, email <a href="mailto:hello@bazzaro.in" className="text-cocoa underline">hello@bazzaro.in</a> with your order reference. Our team will confirm eligibility and pickup instructions.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
