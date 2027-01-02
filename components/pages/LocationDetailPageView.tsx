import { EditorialPanel } from "@/components/ui/EditorialPanel";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { MapPin, Clock, Mail, ArrowUpRight } from "lucide-react";
import type { StoreLocation } from "@/lib/types";

interface LocationDetailPageViewProps {
  location: StoreLocation;
}

export function LocationDetailPageView({ location }: LocationDetailPageViewProps) {
  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs
            items={[{ label: "Location information", href: "/locations/" }, { label: location.city }]}
          />

          <div className="mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-brand bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
                            <span>{location.country} · Location information</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl mt-4 leading-tight">
              {location.city}
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
              {location.slug === "online-flagship" ? "Browse online or ask about product and delivery details before purchasing." : "Viewing locations and opening hours are not currently confirmed. Please contact us before travelling."}
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 md:py-20">
        <div className="grid md:grid-cols-[1fr_1fr] gap-12 items-start">
          <div className="relative aspect-[4/3] rounded-brand overflow-hidden border border-line shadow-card bg-surface">
            <EditorialPanel label="BAZZARO" title={location.city} />
            <div className="absolute bottom-0 inset-x-0 bg-ink px-4 py-3 text-ivory">
              <p className="font-serif text-lg leading-tight">
                {location.slug === "online-flagship" ? "Email us about delivery" : "Confirm details before visiting"}
              </p>
            </div>
          </div>

          <div className="bg-surface rounded-brand p-8 border border-line shadow-card space-y-7">
            <span className="foil-stamp text-xs">LOCATION INFORMATION</span>

            <div className="space-y-6 text-sm font-sans">
              <div>
                <span className="micro-label text-cocoa flex items-center gap-1.5 text-micro">
                  <MapPin size={12} />
                  LOCATION DETAILS
                </span>
                <p className="text-ink font-medium mt-1">{location.address}</p>
                <p className="text-cocoa font-sans text-xs">{location.country}</p>
              </div>

              <div className="pt-4 border-t border-line/60">
                <span className="micro-label text-cocoa flex items-center gap-1.5 text-micro">
                  <Clock size={12} />
                  AVAILABILITY
                </span>
                <p className="text-ink font-medium mt-1">{location.hours}</p>
              </div>

              <div className="pt-4 border-t border-line/60">
                <span className="micro-label text-cocoa flex items-center gap-1.5 text-micro">
                  <Mail size={12} />
                  CONCIERGE CONTACT
                </span>
                <p className="text-ink font-medium mt-1"><a className="underline" href={`mailto:${location.phone}`}>{location.phone}</a></p>
                <p className="text-xs text-ink/60 mt-0.5">Use email to ask about availability, or browse the contact information.</p>
              </div>
            </div>

            <div className="pt-4 border-t border-line flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-brand bg-espresso text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-colors"
              >
                Contact BAZZARO
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
