"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { cn } from "@/lib/cn";

const MAX_OFFSET = 8;

export function MagneticButton({
  children,
  className,
  strength = 0.35,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      quickX.current = gsap.quickTo(ref.current, "x", {
        duration: 0.5,
        ease: "power3.out",
      });
      quickY.current = gsap.quickTo(ref.current, "y", {
        duration: 0.5,
        ease: "power3.out",
      });
    },
    { scope: ref }
  );

  function canAnimate() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current || !quickX.current || !quickY.current || !canAnimate()) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    quickX.current(Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, relX * strength)));
    quickY.current(Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, relY * strength)));
  }

  function handleMouseLeave() {
    quickX.current?.(0);
    quickY.current?.(0);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("inline-block", className)}
    >
      {children}
    </div>
  );
}
