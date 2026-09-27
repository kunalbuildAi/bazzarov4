import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export function RatingRow({
  rating = 0,
  reviewCount = 0,
  className,
}: {
  rating?: number;
  reviewCount?: number;
  className?: string;
}) {
  if (rating <= 0 || reviewCount <= 0) return null;
  const rounded = Math.round(rating * 2) / 2;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={14}
            strokeWidth={1.5}
            className={cn(
              i <= rounded
                ? "fill-ink text-ink"
                : i - 0.5 === rounded
                  ? "fill-ink/40 text-ink"
                  : "text-ink/25"
            )}
          />
        ))}
      </div>
      <span className="text-[12px] text-ink/70">
        <span className="sr-only">Rated {rating.toFixed(1)} out of 5</span>
        <span aria-hidden="true">
          {rating.toFixed(1)} · {reviewCount.toLocaleString()} review{reviewCount === 1 ? "" : "s"}
        </span>
      </span>
    </div>
  );
}
