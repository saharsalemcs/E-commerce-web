import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

export function Price({ piasters, className }) {
  return (
    <span className={cn("font-semibold tabular-nums", className)}>
      {formatPrice(piasters)}
    </span>
  );
}
