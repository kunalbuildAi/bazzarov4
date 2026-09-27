import { cn } from "@/lib/cn";

export function Badge({
  children,
  variant = "ink",
  className,
}: {
  children: React.ReactNode;
  variant?: "ink" | "red";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block px-2 py-1 text-[10px] uppercase tracking-widest-plus rounded-brand",
        variant === "red" ? "bg-red text-cream" : "bg-ink text-cream",
        className
      )}
    >
      {children}
    </span>
  );
}
