import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = { title: "Addresses" };

export default function AddressesPage() {
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Account", href: "/account/" }, { label: "Addresses" }]} />
      <h1 className="font-display text-3xl md:text-5xl mt-4 mb-10">Addresses</h1>

      <div className="grid sm:grid-cols-2 gap-4 max-w-[640px]">
        <div className="border border-ink/15 rounded-brand p-6">
          <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
            Primary Shipping Address
          </span>
          <p className="text-sm mt-3 text-ink font-medium">Bazzaro Member</p>
          <p className="text-sm text-ink/70 mt-1">
            Flat 4B, Green Park
            <br />
            New Delhi, Delhi 110016
            <br />
            India
          </p>
        </div>

        <button
          type="button"
          className="border border-dashed border-ink/25 rounded-brand p-6 text-sm text-ink/60 hover:text-ink hover:border-ink transition-colors text-left"
        >
          + Add a new address
        </button>
      </div>

      <p className="text-[12px] text-ink/60 mt-8 max-w-[640px]">
        Default address used for fast 1-click checkout.
      </p>
    </Container>
  );
}
