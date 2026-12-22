"use client";

import { useEffect } from "react";
import { trackCommerce } from "@/lib/analytics";
import { trackRecentView } from "@/lib/recentlyViewed";

export function TrackView({ slug, price }: { slug: string; price?: number }) {
  useEffect(() => {
    trackRecentView(slug);
    if (typeof price === "number") trackCommerce("view_item", [{productSlug:slug,price}]);
  }, [slug, price]);
  return null;
}
