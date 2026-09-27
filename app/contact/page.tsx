import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with BAZZARO customer service, or find a store near you.",
};

export default function ContactPage() {
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <SectionHeading
        eyebrow="Get in touch"
        title="Contact Us"
        description="We aim to reply to every message within one business day."
        className="mt-6 mb-12"
      />

      <div className="grid md:grid-cols-[1fr_1.3fr] gap-14">
        <div className="space-y-8">
          <div>
            <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
              Customer Support & Orders
            </span>
            <p className="text-sm text-ink/80 mt-2">hello@bazzaro.com</p>
            <p className="text-sm text-ink/60 mt-1">Order queries, shipping tracking & studio inquiries</p>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
              Press &amp; Collaborations
            </span>
            <p className="text-sm text-ink/80 mt-2">press@bazzaro.com</p>
            <p className="text-sm text-ink/60 mt-1">Artist submissions & studio partnerships</p>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
              Studio &amp; Flagship
            </span>
            <p className="text-sm text-ink/80 mt-2">
              Dispatched with tracked express delivery pan-India.
            </p>
            <Link
              href="/shop/"
              className="text-[11px] uppercase tracking-widest-plus border-b border-ink pb-1 mt-3 inline-block hover:text-red hover:border-red transition-colors"
            >
              Browse all totes (₹600)
            </Link>
          </div>
        </div>

        <ContactForm />
      </div>
    </Container>
  );
}
