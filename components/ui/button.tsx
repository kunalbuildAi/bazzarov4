import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "default"
    | "caramel"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | "champagne";
  size?: "default" | "sm" | "lg" | "icon" | "pill";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center whitespace-nowrap text-xs uppercase tracking-widest-plus font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none";

    const variants: Record<string, string> = {
      default:
        "bg-espresso text-ivory hover:bg-cocoa shadow-sm active:scale-[0.99]",
      caramel:
        "bg-caramel text-ivory hover:bg-cocoa shadow-sm active:scale-[0.99]",
      champagne:
        "bg-champagne text-espresso hover:bg-champagne-light shadow-sm active:scale-[0.99]",
      outline:
        "border border-line bg-surface text-ink hover:border-caramel hover:text-espresso",
      secondary:
        "bg-canvas text-ink border border-line/80 hover:bg-surface hover:border-caramel/40",
      ghost:
        "text-ink/80 hover:bg-canvas hover:text-espresso",
      link:
        "text-cocoa underline-offset-4 hover:underline p-0 h-auto",
    };

    const sizes: Record<string, string> = {
      default: "h-11 px-7 rounded-full",
      sm: "h-9 px-5 text-[11px] rounded-full",
      lg: "h-13 px-9 text-sm rounded-full",
      pill: "h-12 px-8 rounded-full",
      icon: "h-10 w-10 rounded-full",
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant] || variants.default,
          sizes[size] || sizes.default,
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
