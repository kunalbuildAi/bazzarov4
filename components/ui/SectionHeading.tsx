import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  level = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Set to h1 on a page's single title heading (one h1 per page). */
  level?: "h1" | "h2";
  className?: string;
}) {
  const Heading = level;
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <div className="flex items-center gap-2">
          <span className="text-brand-caramel text-xs">✦</span>
          <span className="micro-label text-brand-cocoa font-medium tracking-[0.25em]">
            {eyebrow}
          </span>
        </div>
      )}
      <Heading className="serif-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-ink tracking-tight leading-[1.05]">
        {title}
      </Heading>
      {description && (
        <p className="text-sm sm:text-base text-muted font-light max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
