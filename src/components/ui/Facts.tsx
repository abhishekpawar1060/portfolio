import type { Metric } from "@/types";
import { cn } from "@/lib/utils";

/** Headline numbers as a ruled row, like the dimensions on a drawing. */
export default function Facts({ items, className }: { items: Metric[]; className?: string }) {
  return (
    <dl className={cn("grid gap-x-8 gap-y-4", className)}>
      {items.map((m) => (
        <div key={m.label} className="flex flex-row-reverse items-baseline justify-end gap-4 border-t border-foreground pt-2 sm:flex-col-reverse sm:items-stretch sm:gap-0">
          <dt className="text-sm leading-snug text-muted-foreground">
            {m.label}
            {m.detail && <span className="block">{m.detail}</span>}
          </dt>
          <dd className="shrink-0 text-2xl font-bold max-sm:w-32 tracking-tight">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}
