import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";

// First, last, and the pages around the current one. A gap becomes null.
const visiblePages = (page, totalPages) => {
  const pages = [];
  for (let n = 1; n <= totalPages; n += 1) {
    if (n === 1 || n === totalPages || Math.abs(n - page) <= 1) pages.push(n);
    else if (pages.at(-1) !== null) pages.push(null);
  }
  return pages;
};

const item =
  "grid size-11 place-items-center rounded-full font-semibold transition";

function Arrow({ href, label, icon: Icon }) {
  return href ? (
    <Link href={href} aria-label={label} className={cn(item, "hover:bg-line")}>
      <Icon aria-hidden="true" className="size-5" />
    </Link>
  ) : (
    <span aria-hidden="true" className={cn(item, "opacity-30")}>
      <Icon className="size-5" />
    </span>
  );
}

export function Pagination({ page, totalPages, hrefFor }) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pages" className="flex items-center justify-center gap-1">
      <Arrow
        href={page > 1 && hrefFor(page - 1)}
        label="Previous page"
        icon={ChevronLeft}
      />
      {visiblePages(page, totalPages).map((n, index) =>
        n === null ? (
          <span key={`gap-${index}`} aria-hidden="true" className="px-1">
            …
          </span>
        ) : (
          <Link
            key={n}
            href={hrefFor(n)}
            aria-label={`Page ${n}`}
            aria-current={n === page ? "page" : undefined}
            className={cn(
              item,
              n === page ? "bg-ink text-white" : "hover:bg-line",
            )}
          >
            {n}
          </Link>
        ),
      )}
      <Arrow
        href={page < totalPages && hrefFor(page + 1)}
        label="Next page"
        icon={ChevronRight}
      />
    </nav>
  );
}
