import Image from "next/image";
import { cn } from "@/lib/cn";

type Tone = "cream" | "ink";

export function Logo({
  size = "md",
  tone = "cream",
  variant = "wordmark",
  className,
}: {
  size?: "sm" | "md" | "lg";
  tone?: Tone;
  variant?: "wordmark" | "mark" | "full";
  className?: string;
}) {
  const px = { sm: 28, md: 40, lg: 72 }[size];
  const markSize = { sm: 22, md: 30, lg: 52 }[size];

  if (variant === "mark") {
    return (
      <span
        className={cn("inline-flex items-center", className)}
        aria-label="BAZZARO"
      >
        <Image
          src={tone === "ink" ? "/images/logos/bazzaro-mark-white.png" : "/images/logos/bazzaro-mark-dark.png"}
          alt="BAZZARO"
          width={markSize}
          height={markSize}
          priority
          className="shrink-0 object-contain"
          style={{ width: markSize / 16 + "rem", height: markSize / 16 + "rem" }}
        />
      </span>
    );
  }

  if (variant === "full") {
    return (
      <span
        className={cn("inline-flex items-center gap-2.5", className)}
        aria-label="BAZZARO"
      >
        <Image
          src={tone === "ink" ? "/images/logos/bazzaro-mark-white.png" : "/images/logos/bazzaro-mark-dark.png"}
          alt=""
          width={markSize}
          height={markSize}
          priority
          className="shrink-0 object-contain"
          style={{ width: markSize / 16 + "rem", height: markSize / 16 + "rem" }}
        />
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

  return (
    <span
      className={cn("inline-flex items-center", className)}
      aria-label="BAZZARO"
    >
      <Image
        src="/images/logos/bazzaro-dark.png"
        alt="BAZZARO"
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