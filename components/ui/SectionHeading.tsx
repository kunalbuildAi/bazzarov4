import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <span className="text-[11px] uppercase tracking-widest-plus text-red">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">{title}</h2>
      {description && (
        <p className="text-sm text-ink/60 max-w-xl">{description}</p>
      )}
    </div>
  );
}
