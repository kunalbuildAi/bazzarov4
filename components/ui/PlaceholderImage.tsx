import Image from "next/image";
import { cn } from "@/lib/cn";

interface PlaceholderImageProps {
  label: string;
  tone?: "cream" | "black";
  aspect?: "portrait" | "square" | "landscape" | "wide";
  rounded?: boolean;
  priority?: boolean;
  srcSet?: string;
  sizes?: string;
  /** Explicit image source — overrides the stand-in. */
  src?: string;
  /** Category or brand name, for the stand-in graphic. */
  material?: string;
  /** Dimensions line, for the stand-in graphic. */
  dimensions?: string;
  fit?: "cover" | "contain";
  imgClassName?: string;
  className?: string;
}

const aspectClass: Record<NonNullable<PlaceholderImageProps["aspect"]>, string> = {
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
};

export function PlaceholderImage({
  label,
  tone = "cream",
  aspect = "portrait",
  rounded = true,
  priority = false,
  srcSet,
  sizes = "(max-width: 768px) 100vw, 50vw",
  src,
  material,
  dimensions,
  fit = "cover",
  imgClassName,
  className,
}: PlaceholderImageProps) {
  const isBlack = tone === "black";

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden",
        aspectClass[aspect],
        rounded && "rounded-brand",
        isBlack ? "bg-ink" : "bg-sand",
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={label}
          fill
          priority={priority}
          srcSet={srcSet}
          sizes={sizes}
          className={cn(fit === "contain" ? "object-contain" : "object-cover", imgClassName)}
        />
      ) : (
        // On-brand stand-in: a bag silhouette line-drawn over the material name.
        // Replaces the previous random Picsum photograph fallback — a product
        // should never render as an unrelated landscape. Swap in real
        // photography via `src` when assets land.
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div
            aria-hidden="true"
            className={cn(
              "relative w-1/2 max-w-[120px] aspect-[3/4] rounded-brand",
              isBlack ? "border border-line/30" : "border border-ink/25"
            )}
          >
            {/* Handles */}
            <span
              className={cn(
                "absolute -top-4 left-1/2 h-7 w-16 -translate-x-1/2 rounded-t-full border border-b-0",
                isBlack ? "border-line/30" : "border-ink/25"
              )}
            />
            <span
              className={cn(
                "absolute top-1/2 left-1/2 h-1 w-8 -translate-x-1/2 -translate-y-1/2",
                isBlack ? "bg-canvas/40" : "bg-ink/25"
              )}
            />
          </div>
          <span
            className={cn(
              "absolute bottom-3 left-3 right-3 text-micro uppercase tracking-widest-plus",
              isBlack ? "text-ivory/60" : "text-ink/60"
            )}
          >
            {material ? `${material} · ${label}` : label}
          </span>
          {dimensions && (
            <span
              className={cn(
                "absolute top-3 right-3 text-micro tabular-nums tracking-widest-plus",
                isBlack ? "text-ivory/60" : "text-ink/60"
              )}
            >
              {dimensions}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
