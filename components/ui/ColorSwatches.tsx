import { getSwatch } from "@/lib/colors";
import { cn } from "@/lib/cn";

export function ColorSwatches({
  colors,
  size = "sm",
  className,
}: {
  colors: string[];
  size?: "sm" | "md";
  className?: string;
}) {
  const dimension = size === "sm" ? "size-3" : "size-4";

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      {colors.map((color) => (
        <span
          key={color}
          title={color}
          role="img"
          aria-label={color}
          className={cn(dimension, "rounded-full ring-1 ring-inset ring-ink/10 shrink-0")}
          style={{ backgroundColor: getSwatch(color) }}
        />
      ))}
    </div>
  );
}
