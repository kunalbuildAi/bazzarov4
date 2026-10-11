import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "caramel" | "champagne" | "outline" | "foil" | "success" | "muted";
}

function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  const base =
    "inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 micro-label text-[10px] font-medium tracking-widest-plus transition-colors";

  const variants: Record<string, string> = {
    default: "bg-espresso text-ivory",
    caramel: "bg-caramel/15 text-cocoa border border-caramel/30",
    champagne: "bg-champagne/20 text-espresso border border-champagne/40",
    outline: "border border-line bg-surface text-ink/80",
    foil: "foil-stamp border border-caramel/30 bg-surface",
    success: "bg-emerald-50 text-emerald-800 border border-emerald-200",
    muted: "bg-canvas text-ink/60 border border-line/60",
  };

  return (
    <div
      className={cn(base, variants[variant] || variants.default, className)}
      {...props}
    />
  );
}

export { Badge };
