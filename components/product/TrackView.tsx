"use client";

import { useEffect } from "react";
import { trackRecentView } from "@/lib/recentlyViewed";

export function TrackView({ slug }: { slug: string }) {
  useEffect(() => {
    trackRecentView(slug);
  }, [slug]);
  return null;
}
