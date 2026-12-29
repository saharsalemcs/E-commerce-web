import { X } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { filtersHref } from "./productFilters";

const priceLabel = ({ minPrice, maxPrice }) => {
  if (minPrice && maxPrice) {
    return `${formatPrice(minPrice)} to ${formatPrice(maxPrice)}`;
  }
  return minPrice
    ? `From ${formatPrice(minPrice)}`
    : `Up to ${formatPrice(maxPrice)}`;
};

export function ActiveFilters({ filters, categoryName }) {
  const { q, category, minPrice, maxPrice, inStock } = filters;

  const chips = [
    q && { label: `"${q}"`, clear: { q: undefined } },
    category && {
      label: categoryName ?? category,
      clear: { category: undefined },
    },
    (minPrice || maxPrice) && {
      label: priceLabel(filters),
      clear: { minPrice: undefined, maxPrice: undefined },
    },
    inStock && { label: "In stock", clear: { inStock: undefined } },
  ].filter(Boolean);

  if (chips.length === 0) return null;

  return (
    <ul aria-label="Active filters" className="flex flex-wrap gap-2">
      {chips.map(({ label, clear }) => (
        <li key={label}>
          <Link
            href={filtersHref(filters, clear)}
            aria-label={`Remove filter: ${label}`}
            className="bg-surface hover:bg-line flex items-center gap-1.5 rounded-full py-1.5 pr-3 pl-4 text-sm font-medium transition"
          >
            {label}
            <X aria-hidden="true" className="size-4" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
