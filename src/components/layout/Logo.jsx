import { siteConfig } from "@/config";
import { cn } from "@/lib/cn";

export function Logo({ compact = false }) {
  return (
    <span className="font-display flex items-center gap-2 text-2xl font-extrabold tracking-tight">
      <svg viewBox="0 0 32 26" aria-hidden="true" className="h-6">
        <path
          d="M2 1h28v9a4.670 4.670 0 0 1-9.330 0 4.670 4.670 0 0 1-9.340 0A4.670 4.670 0 0 1 2 10z"
          className="fill-accent"
        />
        <path
          d="M5.500 17v7.500h21V17"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
      </svg>
      {/* `compact` leaves only the picture on small screens. */}
      <span className={cn(compact && "max-sm:sr-only")}>{siteConfig.name}</span>
    </span>
  );
}
