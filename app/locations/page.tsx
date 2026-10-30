import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { locations } from "@/lib/data/locations";
import { Sparkles, MapPin, Clock, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Atelier Salons & Locations — BAZZARO",
  description: "Visit the BAZZARO private salons, flagship spaces, and partner galleries across India.",
};

export default function LocationsPage() {
  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Salons & Locations" }]} />

          <div className="mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
              <Sparkles size={11} className="text-caramel" />
              <span>Private Salons</span>
            </div>
            <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight">
              Atelier Salons
            </h1>
            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
              Experience the weight of lost-wax cast 18K PVD gold stainless steel and structured archival canvas in person.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 md:py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {locations.map((loc, i) => (
            <Reveal key={loc.slug} delay={i * 80}>
              <div className="bg-surface rounded-2xl p-7 sm:p-8 border border-line shadow-card hover:border-caramel/40 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-line/60">
                    <span className="micro-label text-caramel flex items-center gap-1.5">
                      <MapPin size={12} />
                      {loc.country}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-caramel/15 text-cocoa">
                      Atelier Salon
                    </span>
                  </div>

                  <h2 className="serif-display text-2xl text-ink mt-4">{loc.city}</h2>
                  <p className="font-sans text-sm text-ink/75 mt-2 leading-relaxed">
                    {loc.address}
                  </p>
                  <p className="font-mono text-xs text-cocoa mt-1">{loc.postcode}</p>

                  <div className="mt-5 pt-4 border-t border-line/60 flex items-center gap-2 text-xs text-ink/70">
                    <Clock size={13} className="text-caramel shrink-0" />
                    <span>{loc.hours}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                  <span className="text-xs text-cocoa">{loc.phone}</span>
                  <Link
                    href={`/location/${loc.slug}/`}
                    className="inline-flex items-center gap-1.5 micro-label text-espresso hover:text-caramel transition-colors"
                  >
                    <span>View Salon</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
