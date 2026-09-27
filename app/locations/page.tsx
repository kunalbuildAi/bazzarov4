import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { locations } from "@/lib/data/locations";

export const metadata: Metadata = {
  title: "Store Locations",
  description: "Find a BAZZARO store near you, including hours and contact details.",
};

export default function LocationsPage() {
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Locations" }]} />
      <SectionHeading
        eyebrow="Visit us"
        title="Store Locations"
        description="BAZZARO Studio ateliers and creative partner spaces across India."
        className="mt-6 mb-10"
      />

      <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
        {locations.map((location, i) => (
          <Reveal key={location.slug} delay={(i % 2) * 80}>
            <Link
              href={`/location/${location.slug}/`}
              className="group flex items-start justify-between border-b border-line pb-6"
            >
              <div>
                <h2 className="font-display text-2xl group-hover:text-red transition-colors">
                  {location.city}
                </h2>
                <p className="text-sm text-ink/60 mt-2">{location.address}</p>
                <p className="text-sm text-ink/60">{location.country}</p>
              </div>
              <span className="text-[11px] uppercase tracking-widest-plus text-ink/60 group-hover:text-red transition-colors shrink-0 mt-2">
                Details
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
