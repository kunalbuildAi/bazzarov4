import Link from "next/link";
import { ButtonHTMLAttributes, AnchorHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "solid" | "ghost" | "bare";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-widest-plus rounded-brand transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

const sizeClass: Record<Size, string> = {
  sm: "px-4 py-2",
  md: "px-6 py-3",
  lg: "px-8 py-3.5",
};

const variantClass: Record<Variant, string> = {
  // Solid dark fill — current primary CTA pattern
  solid:
    "bg-ink text-cream hover:bg-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red",
  // Ghost outlined — 1px border, transparent fill, inverts on hover (SSENSE signature)
  ghost:
    "border border-ink text-ink bg-transparent hover:bg-ink hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red",
  // Bare — no border, no fill (used inside product cards for tonal link)
  bare:
    "text-ink hover:text-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    as: "link";
    href: string;
  };

export type ActionButtonProps = ButtonProps | LinkProps;

export const ActionButton = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ActionButtonProps
>(function ActionButton(props, ref) {
  const {
    variant = "solid",
    size = "md",
    className,
    children,
  } = props;

  const cls = cn(base, sizeClass[size], variantClass[variant], className);

  if ("as" in props && props.as === "link") {
    const { as: _ignored, variant: _v, size: _s, className: _c, children: _ch, ...rest } =
      props;
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} className={cls} {...rest}>
        {children}
      </Link>
    );
  }

  const { as: _ignored, variant: _v, size: _s, className: _c, children: _ch, ...rest } =
    props as ButtonProps;
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} className={cls} {...rest}>
      {children}
    </button>
  );
});
