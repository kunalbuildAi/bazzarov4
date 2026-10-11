import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { locations, getLocation } from "@/lib/data/locations";
import { Sparkles, MapPin, Clock, Phone, Mail, ArrowUpRight } from "lucide-react";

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
    title: `${location.city} — BAZZARO Atelier Salon`,
    description: `Private appointments, bespoke sizing, and gallery viewings at ${location.city}, ${location.country}.`,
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
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs
            items={[{ label: "Salons", href: "/locations/" }, { label: location.city }]}
          />

          <div className="mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
              <Sparkles size={11} className="text-caramel" />
              <span>{location.country} · Atelier Salon</span>
            </div>
            <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight">
              {location.city}
            </h1>
            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
              Private viewings, bespoke ring sizing, and personal consultations by appointment.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 md:py-20">
        <div className="grid md:grid-cols-[1fr_1fr] gap-12 items-start">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-line shadow-card bg-surface">
            <Image
              src="/images/hero_model_2k.jpg"
              alt={`BAZZARO ${location.city}`}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 text-ivory">
              <span className="micro-label text-champagne text-[10px]">PRIVATE SALON APPOINTMENT</span>
              <p className="font-editorial-serif text-lg mt-0.5">By Invitation &amp; Reservation</p>
            </div>
          </div>

          <div className="bg-surface rounded-2xl p-8 border border-line shadow-card space-y-7">
            <span className="foil-stamp text-xs">SALON DOSSIER</span>

            <div className="space-y-6 text-sm font-sans">
              <div>
                <span className="micro-label text-cocoa flex items-center gap-1.5 text-[10px]">
                  <MapPin size={12} />
                  SALON ADDRESS
                </span>
                <p className="text-ink font-medium mt-1">{location.address}</p>
                <p className="text-cocoa font-mono text-xs">{location.postcode}, {location.country}</p>
              </div>

              <div className="pt-4 border-t border-line/60">
                <span className="micro-label text-cocoa flex items-center gap-1.5 text-[10px]">
                  <Clock size={12} />
                  HOURS OF OPERATION
                </span>
                <p className="text-ink font-medium mt-1">{location.hours}</p>
              </div>

              <div className="pt-4 border-t border-line/60">
                <span className="micro-label text-cocoa flex items-center gap-1.5 text-[10px]">
                  <Mail size={12} />
                  CONCIERGE CONTACT
                </span>
                <p className="text-ink font-medium mt-1">{location.phone}</p>
                <p className="text-xs text-ink/60 mt-0.5">WhatsApp priority assistance available 7 days a week.</p>
              </div>
            </div>

            <div className="pt-4 border-t border-line flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-espresso text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-colors"
              >
                Book Appointment
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
