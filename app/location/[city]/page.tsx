import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { locations, getLocation } from "@/lib/data/locations";

export function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const location = getLocation(city);
  if (!location) return {};
  return {
    title: `${location.city} Store`,
    description: `Visit the BAZZARO store in ${location.city}, ${location.country}. Address, hours and contact details.`,
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const location = getLocation(city);
  if (!location) notFound();

  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{ label: "Locations", href: "/locations/" }, { label: location.city }]} />

      <div className="grid md:grid-cols-2 gap-10 md:gap-16 mt-8">
        <PlaceholderImage label={`BAZZARO ${location.city}`} tone="black" aspect="portrait" />

        <div>
          <span className="text-[11px] uppercase tracking-widest-plus text-red">
            {location.country}
          </span>
          <h1 className="font-display text-3xl md:text-4xl mt-3">
            BAZZARO {location.city}
          </h1>

          <dl className="mt-8 space-y-6">
            <div>
              <dt className="text-[11px] uppercase tracking-widest-plus text-ink/70">Address</dt>
              <dd className="text-sm text-ink/80 mt-1">
                {location.address}
                <br />
                {location.postcode}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-widest-plus text-ink/70">Hours</dt>
              <dd className="text-sm text-ink/80 mt-1">{location.hours}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-widest-plus text-ink/70">Phone</dt>
              <dd className="text-sm text-ink/80 mt-1">{location.phone}</dd>
            </div>
          </dl>
        </div>
      </div>
    </Container>
  );
}
