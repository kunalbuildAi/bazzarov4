import { cn } from "@/lib/cn";

export function HamburgerIcon({ open, className }: { open: boolean; className?: string }) {
  return (
    <span className={cn("relative block size-4", className)} aria-hidden="true">
      <span
        className={cn(
          "absolute left-0 top-1/2 block h-[1.5px] w-full bg-current transition-transform duration-300 ease-out",
          open ? "translate-y-0 rotate-45" : "-translate-y-[5px] rotate-0"
        )}
      />
      <span
        className={cn(
          "absolute left-0 top-1/2 block h-[1.5px] w-full bg-current transition-opacity duration-200 ease-out",
          open ? "opacity-0" : "opacity-100"
        )}
      />
      <span
        className={cn(
          "absolute left-0 top-1/2 block h-[1.5px] w-full bg-current transition-transform duration-300 ease-out",
          open ? "translate-y-0 -rotate-45" : "translate-y-[5px] rotate-0"
        )}
      />
    </span>
  );
}
