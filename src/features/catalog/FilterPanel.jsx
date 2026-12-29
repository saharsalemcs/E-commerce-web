"use client";

import { SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";
import { cn } from "@/lib/cn";
import { filtersHref } from "./productFilters";

const toPiasters = (pounds) =>
  pounds ? Math.round(Number(pounds) * 100) : undefined;

const toPounds = (piasters) => (piasters ? piasters / 100 : "");

function PriceForm({ filters }) {
  const router = useRouter();
  const [error, setError] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const minPrice = toPiasters(form.get("min"));
    const maxPrice = toPiasters(form.get("max"));

    if (minPrice && maxPrice && minPrice > maxPrice) {
      setError("The lowest price is above the highest.");
      return;
    }
    setError(null);
    router.push(filtersHref(filters, { minPrice, maxPrice }));
  };

  const field = { type: "number", min: 0, step: "0.01", inputMode: "decimal" };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <Input
          {...field}
          label="From"
          name="min"
          defaultValue={toPounds(filters.minPrice)}
        />
        <Input
          {...field}
          label="To"
          name="max"
          defaultValue={toPounds(filters.maxPrice)}
        />
      </div>
      {error && (
        <p role="alert" className="text-danger text-sm">
          {error}
        </p>
      )}
      <Button type="submit" variant="outline" size="sm" className="w-full">
        Apply price
      </Button>
    </form>
  );
}

export function FilterPanel({ filters, categories }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button
        variant="outline"
        className="w-full lg:hidden"
        aria-expanded={open}
        aria-controls="filters"
        onClick={() => setOpen((value) => !value)}
      >
        <SlidersHorizontal aria-hidden="true" className="size-4" />
        {open ? "Hide filters" : "Filters"}
      </Button>

      <div
        id="filters"
        className={cn("space-y-8 pt-6 lg:block lg:pt-0", !open && "hidden")}
      >
        <section aria-labelledby="filter-category" className="space-y-2">
          <h2 id="filter-category" className="text-lg font-bold">
            Category
          </h2>
          <ul>
            {[{ name: "All products" }, ...categories].map(
              ({ slug, name, tone }) => {
                const active = filters.category === slug;
                return (
                  <li key={slug ?? "all"}>
                    <Link
                      href={filtersHref(filters, { category: slug })}
                      aria-current={active ? "true" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-lg py-1.5 hover:underline",
                        active && "font-bold",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: tone }}
                        className={cn(
                          "border-line size-4 rounded-full",
                          !tone && "border",
                          active && "ring-ink ring-2 ring-offset-2",
                        )}
                      />
                      {name}
                    </Link>
                  </li>
                );
              },
            )}
          </ul>
        </section>

        <section aria-labelledby="filter-price" className="space-y-2">
          <h2 id="filter-price" className="text-lg font-bold">
            Price (EGP)
          </h2>
          {/* The key refills the inputs when the URL changes. */}
          <PriceForm
            key={`${filters.minPrice}-${filters.maxPrice}`}
            filters={filters}
          />
        </section>

        <label className="flex cursor-pointer items-center gap-3 font-medium">
          <input
            type="checkbox"
            checked={Boolean(filters.inStock)}
            onChange={(event) =>
              router.push(
                filtersHref(filters, {
                  inStock: event.target.checked || undefined,
                }),
                { scroll: false },
              )
            }
            className="accent-brand size-5"
          />
          In stock only
        </label>
      </div>
    </div>
  );
}
