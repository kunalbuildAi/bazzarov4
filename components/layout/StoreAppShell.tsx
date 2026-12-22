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
}: {
  children: React.ReactNode;
  featured?: { product: Product; imageSrc: string | null }[];
}) {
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
