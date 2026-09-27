import { cn } from "@/lib/cn";

export function MasonryGrid({
  children,
  className,
}: {
  children: React.ReactNode[];
  className?: string;
}) {
  return (
    <div className={cn("columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6", className)}>
      {children.map((child, i) => (
        <div key={i} className="mb-4 md:mb-6 break-inside-avoid">
          {child}
        </div>
      ))}
    </div>
  );
}
