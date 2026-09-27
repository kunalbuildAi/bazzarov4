import Image from "next/image";
import { cn } from "@/lib/cn";

type Tone = "cream" | "ink";

/**
 * Logo renders the supplied Bazzaro logo PNG. The dark PNG is reversed for
 * dark backgrounds by applying CSS filter: invert() when tone="ink".
 * No separate light variant was provided.
 */
export function Logo({
  size = "md",
  tone = "cream",
  className,
}: {
  size?: "sm" | "md" | "lg";
  tone?: Tone;
  className?: string;
}) {
  const px = { sm: 28, md: 40, lg: 72 }[size];

  return (
    <span
      className={cn("inline-flex items-center", className)}
      aria-label="BAZZARO"
    >
      <Image
        src="/images/logos/bazzaro-dark.png"
        alt=""
        width={px * 3}
        height={px}
        sizes={`${px * 3}px`}
        priority
        className={cn(
          "h-auto shrink-0",
          tone === "ink" && "invert"
        )}
        style={{ width: "auto", height: px / 16 + "rem" }}
      />
    </span>
  );
}