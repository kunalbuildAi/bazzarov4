"use client";

import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Sparkles, User, Package, Heart, MapPin, ShieldCheck, LogOut } from "lucide-react";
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
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Account Suite" }]} />

          <div className="mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
              <Sparkles size={11} className="text-caramel" />
              <span>{isLoggedIn && firstName ? `Private Client · ${firstName}` : "Private Client Salon"}</span>
            </div>
            <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight">
              {isLoggedIn && firstName ? `Welcome, ${firstName}` : "Client Suite"}
            </h1>
            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
              {isLoggedIn
                ? "Manage your personal collection, tracked express dispatches, and private atelier preferences."
                : "Sign in with your mobile number to view personal commissions and express courier status."}
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="grid lg:grid-cols-[240px_1fr] gap-10 lg:gap-14 items-start">
          <nav aria-label="Account Suite Navigation" className="lg:sticky lg:top-28">
            <div className="bg-surface rounded-2xl p-5 border border-line shadow-card space-y-1">
              <span className="micro-label text-cocoa/70 px-3 py-2 block text-[10px]">
                CLIENT SERVICES
              </span>
              {NAV.map((item) => {
                const Icon = item.icon;
                const isActive = currentPath === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl text-xs uppercase tracking-widest-plus transition-colors ${
                      isActive
                        ? "bg-caramel/15 text-espresso font-semibold"
                        : "text-ink/75 hover:text-espresso hover:bg-canvas/60"
                    }`}
                  >
                    <Icon size={14} className={isActive ? "text-caramel" : "text-cocoa"} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              {isLoggedIn && (
                <button
                  type="button"
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-xs uppercase tracking-widest-plus text-red/80 hover:text-red hover:bg-red/5 transition-colors cursor-pointer mt-2 pt-2 border-t border-line/60"
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              )}
            </div>

            <div className="mt-6 p-5 rounded-2xl bg-espresso text-ivory border border-white/10 text-xs">
              <span className="micro-label text-champagne">VIP LIAISON</span>
              <p className="font-editorial-serif text-sm mt-1 text-ivory/80">
                Need priority sizing or custom gifting engraving?
              </p>
              <Link
                href="/contact/"
                className="mt-3 inline-block micro-label text-champagne hover:underline"
              >
                Inquire with Concierge →
              </Link>
            </div>
          </nav>

          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </div>
  );
}
