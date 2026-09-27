import { Check } from "lucide-react";

export function BestForList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  if (!items?.length) return null;
  return (
    <ul className={`space-y-1.5 ${className ?? ""}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-[13px] text-ink/80">
          <Check
            size={14}
            strokeWidth={2}
            className="mt-1 shrink-0 text-ink"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
