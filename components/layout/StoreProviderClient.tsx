"use client";

import { StoreProvider } from "@/lib/store";

export function StoreProviderClient({ children }: { children: React.ReactNode }) {
  return <StoreProvider>{children}</StoreProvider>;
}
