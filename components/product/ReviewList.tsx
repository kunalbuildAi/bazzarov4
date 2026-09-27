"use client";

import { useState } from "react";
import { Star, ThumbsUp } from "lucide-react";
import { Review } from "@/lib/data/reviews";
import { cn } from "@/lib/cn";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  const [showAll, setShowAll] = useState(false);
  const [helpful, setHelpful] = useState<Record<string, number>>({});

  if (reviews.length === 0) return null;
  const visible = showAll ? reviews : reviews.slice(0, 3);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="mt-12 border-t border-ink/15 pt-10"
    >
      <div className="flex items-baseline justify-between mb-6">
        <h2 id="reviews-heading" className="font-display text-2xl md:text-3xl">
          Reviews
        </h2>
        <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
          {reviews.length} verified
        </span>
      </div>

      <ul className="space-y-8">
        {visible.map((r) => {
          const helpfulCount = (r.helpful ?? 0) + (helpful[r.id] ?? 0);
          const voted = helpful[r.id] !== undefined;
          return (
            <li
              key={r.id}
              className="border-b border-ink/10 pb-6 last:border-b-0 last:pb-0"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="flex" aria-label={`Rated ${r.rating} of 5`}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      size={14}
                      strokeWidth={1.5}
                      className={cn(
                        i <= r.rating
                          ? "fill-ink text-ink"
                          : "text-ink/25"
                      )}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-sm font-medium">{r.title}</span>
              </div>

              <p className="text-sm text-ink/70 leading-relaxed mb-3">{r.body}</p>

              <div className="flex items-center gap-4 text-[11px] uppercase tracking-widest-plus text-ink/60">
                <span>
                  {r.author}
                  {r.verified && (
                    <span className="ml-2 text-ink/50">· Verified buyer</span>
                  )}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={r.date}>
                  {new Date(r.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <button
                  type="button"
                  onClick={() =>
                    setHelpful((prev) => ({ ...prev, [r.id]: voted ? -1 : 1 }))
                  }
                  aria-pressed={voted}
                  className={cn(
                    "flex items-center gap-1.5 ml-auto transition-colors",
                    voted ? "text-ink" : "text-ink/60 hover:text-ink"
                  )}
                >
                  <ThumbsUp size={12} strokeWidth={1.5} aria-hidden="true" />
                  Helpful ({helpfulCount})
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {reviews.length > 3 && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="mt-6 text-[11px] uppercase tracking-widest-plus text-ink/60 hover:text-red transition-colors"
        >
          {showAll
            ? "Show fewer reviews"
            : `Show all ${reviews.length} reviews`}
        </button>
      )}
    </section>
  );
}
