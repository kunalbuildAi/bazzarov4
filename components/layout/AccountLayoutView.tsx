"use client";

import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { User, Package, Heart, MapPin, ShieldCheck, LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth";

const NAV = [
  { href: "/account/", label: "Atelier Profile", icon: User },
  { href: "/account/orders/", label: "Dispatches & Orders", icon: Package },
  { href: "/wishlist/", label: "Private Vault", icon: Heart },
  { href: "/account/addresses/", label: "Delivery Addresses", icon: MapPin },
  { href: "/contact/", label: "Concierge Desk", icon: ShieldCheck },
];

interface AccountLayoutViewProps {
  currentPath?: string;
  children: React.ReactNode;
}

export function AccountLayoutView({ currentPath = "/account/", children }: AccountLayoutViewProps) {
  const { user, isLoggedIn, logout } = useAuth();
  const firstName = user?.fullName ? user.fullName.split(" ")[0] : null;

  return (
    <div className="bg-canvas min-h-screen text-ink">
      {/* Atelier Suite Masthead */}
      <section className="relative overflow-hidden border-b border-line bg-surface/60 pt-8 pb-10 sm:pt-14 sm:pb-14">
        <Container>
          <Breadcrumbs items={[{ label: "Account Suite" }]} />

          <div className="mt-6 sm:mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-brand bg-brand-caramel/10 border border-brand-caramel/25 text-brand-cocoa text-micro font-semibold uppercase tracking-wider font-sans">
              <span>{isLoggedIn && firstName ? `Private Client Salon · ${firstName}` : "Private Client Salon"}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl mt-3 sm:mt-4 leading-tight text-ink font-normal">
              {isLoggedIn && firstName ? `Welcome, ${firstName}` : "Client Salon"}
            </h1>
            <p className="font-sans text-sm sm:text-base text-muted mt-2 sm:mt-3 leading-relaxed max-w-xl">
              {isLoggedIn
                ? "Manage your account details and view verified orders when the secure service is available."
                : "Verify your mobile number to access account details when the secure account service is available."}
            </p>
          </div>

          {/* Mobile Horizontal Navigation Strip */}
          <div className="mt-6 -mx-4 px-4 sm:hidden flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-line/70 pt-4">
            {NAV.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-brand text-xs uppercase tracking-wider font-sans whitespace-nowrap border transition-colors shrink-0 ${
                    isActive
                      ? "bg-sand/60 text-ink border-brand-cocoa font-semibold"
                      : "bg-surface/80 text-muted border-line hover:text-ink hover:border-line"
                  }`}
                >
                  <Icon size={13} className={isActive ? "text-brand-cocoa" : "text-muted"} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Main Suite Workspace */}
      <Container className="py-8 sm:py-14">
        <div className="grid lg:grid-cols-[260px_1fr] gap-8 lg:gap-12 items-start">
          {/* Desktop Navigation Sidebar */}
          <nav aria-label="Account Suite Navigation" className="hidden sm:block lg:sticky lg:top-28">
            <div className="bg-surface rounded-brand p-4 border border-line space-y-1">
              <span className="text-micro font-semibold uppercase tracking-wider text-muted px-3 py-2 block font-sans">
                CLIENT SERVICES
              </span>
              {NAV.map((item) => {
                const Icon = item.icon;
                const isActive = currentPath === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-brand text-xs uppercase tracking-wider font-sans transition-colors ${
                      isActive
                        ? "bg-sand/50 text-ink font-semibold border-l-2 border-brand-cocoa pl-2.5"
                        : "text-muted hover:text-ink hover:bg-canvas/80"
                    }`}
                  >
                    <Icon size={14} className={isActive ? "text-brand-cocoa" : "text-muted"} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              {isLoggedIn && (
                <button
                  type="button"
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-brand text-xs uppercase tracking-wider font-sans text-error hover:text-error hover:bg-error/10 transition-colors cursor-pointer mt-3 pt-3 border-t border-line/70"
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              )}
            </div>

            {/* Direct Atelier Liaison Card */}
            <div className="mt-6 p-5 rounded-brand bg-ink text-ivory border border-line text-xs">
              <span className="text-micro font-semibold uppercase tracking-wider text-champagne block font-sans">
                DIRECT LIAISON
              </span>
              <p className="font-serif text-lg text-ivory mt-1">Personal Atelier Advisor</p>
              <p className="font-sans text-xs text-ivory/75 mt-1 leading-relaxed">
                Assistance with custom ring sizing, expedited delivery, or curated gifting inquiries.
              </p>
              <Link
                href="/contact/"
                className="mt-3 inline-flex items-center gap-1.5 text-xs text-champagne hover:underline font-sans font-medium"
              >
                <span>Inquire with Concierge</span>
                <span>→</span>
              </Link>
            </div>
          </nav>

          {/* Primary View Container */}
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </div>
  );
}
