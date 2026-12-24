import React from "react";
import { StoreProvider } from "@/lib/store";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnalyticsConsent } from "@/components/layout/AnalyticsConsent";
import { Product } from "@/lib/types";

export function StoreAppShell({
  children,
  featured = [],
  commerceMinimal = false,
}: {
  children: React.ReactNode;
  featured?: { product: Product; imageSrc: string | null }[];
  commerceMinimal?: boolean;
}) {
  if (commerceMinimal) return (
    <StoreProvider>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="bg-surface border-b border-line">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-7 min-h-[68px] flex items-center justify-between gap-3">
          <a href="/" aria-label="BAZZARO home"><img src="/images/bazzaro_logo_dark_v2.png" width={156} height={50} alt="BAZZARO" className="w-[126px] sm:w-[156px] h-auto"/></a>
          <a href="/contact/" className="text-sm font-semibold min-h-11 inline-flex items-center underline underline-offset-4">Need help?</a>
        </div>
      </header>
      <main id="main" className="flex-1">{children}</main>
      <footer className="mt-auto bg-surface border-t border-line">
        <nav aria-label="Store policies" className="mx-auto max-w-[1140px] px-4 sm:px-7 py-5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
          <a href="/shipping/" className="underline min-h-11 inline-flex items-center">Delivery &amp; exchanges</a>
          <a href="/privacy/" className="underline min-h-11 inline-flex items-center">Privacy</a>
          <a href="/terms/" className="underline min-h-11 inline-flex items-center">Terms</a>
          <a href="/contact/" className="underline min-h-11 inline-flex items-center">Contact</a>
        </nav>
      </footer>
      <AnalyticsConsent />
    </StoreProvider>
  );
  return (
    <StoreProvider>
      <SmoothScroll>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header featured={featured} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <AnalyticsConsent />
      </SmoothScroll>
    </StoreProvider>
  );
}
