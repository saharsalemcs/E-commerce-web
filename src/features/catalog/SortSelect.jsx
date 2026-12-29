"use client";

import { useRouter } from "next/navigation";
import { filtersHref, SORT_OPTIONS } from "./productFilters";

export function SortSelect({ filters }) {
  const router = useRouter();

  return (
    <label className="flex items-center gap-2">
      <span className="text-muted text-sm">Sort by</span>
      <select
        value={filters.sort}
        onChange={(event) =>
          router.push(filtersHref(filters, { sort: event.target.value }), {
            scroll: false,
          })
        }
        className="border-line hover:border-ink h-11 cursor-pointer rounded-full border bg-white px-4 text-sm font-semibold"
      >
        {SORT_OPTIONS.filter((o) => !o.needsSearch || filters.q).map(
          ({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ),
        )}
      </select>
    </label>
  );
}
