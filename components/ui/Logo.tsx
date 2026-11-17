import Image from "next/image";
import { cn } from "@/lib/cn";

type Tone = "canvas" | "ivory" | "cream" | "ink";

export function Logo({
  size = "md",
  tone = "ivory",
  variant = "wordmark",
  className,
}: {
  size?: "sm" | "md" | "lg";
  tone?: Tone;
  variant?: "wordmark" | "mark" | "full";
  className?: string;
}) {
  const heightPx = { sm: 26, md: 36, lg: 54 }[size];
  const widthPx = Math.round(heightPx * 2.8);

  const logoSrc = tone === "ink" ? "/images/bazzaro_logo_dark.png" : "/images/bazzaro_logo_ivory.png";

  return (
    <span
      className={cn("inline-flex items-center select-none", className)}
      aria-label="bazzaro — UNIQUELY YOU"
    >
      <Image
        src={logoSrc}
        alt="bazzaro"
        width={widthPx}
        height={heightPx}
        priority
        className="h-auto w-auto shrink-0 object-contain"
        style={{ height: heightPx / 16 + "rem" }}
      />
    </span>
  );
}