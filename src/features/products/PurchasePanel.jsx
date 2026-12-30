"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Field";
import { Price } from "@/components/ui/Price";
import { addToCart } from "@/features/cart/cartActions";
import { MAX_QUANTITY } from "@/features/cart/constants";
import { cn } from "@/lib/cn";
import {
  findVariant,
  getOptions,
  initialSelection,
  isAvailable,
  select,
} from "./variantOptions";

function OptionGroup({ option, selected, available, onSelect }) {
  const { key, label, values } = option;

  return (
    <fieldset>
      <legend className="font-semibold">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {values.map((value) => (
          <label key={value ?? "none"} className="relative cursor-pointer">
            <input
              type="radio"
              name={key}
              checked={selected === value}
              onChange={() => onSelect(value)}
              className="peer absolute inset-0 cursor-pointer opacity-0"
            />
            <span
              className={cn(
                "border-ink/25 peer-checked:border-brand peer-checked:bg-brand peer-focus-visible:outline-brand grid h-12 min-w-14 place-items-center rounded-2xl border px-4 font-semibold transition peer-checked:text-white peer-hover:border-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2",
                !available(value) &&
                  "text-muted bg-surface border-dashed line-through",
              )}
            >
              {value ?? "Standard"}
              {!available(value) && (
                <span className="sr-only"> (sold out)</span>
              )}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function PurchasePanel({ slug, variants, chosenVariantId }) {
  const options = getOptions(variants);
  const [selection, setSelection] = useState(() =>
    initialSelection(
      options,
      variants.find(({ id }) => id === chosenVariantId),
    ),
  );
  const [result, formAction, pending] = useActionState(addToCart, null);

  const variant = findVariant(variants, options, selection);
  const missing = options.filter(({ key }) => !(key in selection));

  const prices = variants.map(({ price }) => price);
  const lowest = Math.min(...prices);
  const isRange = !variant && lowest !== Math.max(...prices);

  const allSoldOut = !variants.some(({ inStock }) => inStock);
  const soldOut = allSoldOut || variant?.inStock === false;

  let status = "In stock";
  if (allSoldOut) status = "Sold out";
  else if (soldOut) status = "Sold out in this option";
  else if (!variant) {
    status = `Choose a ${missing.map(({ label }) => label.toLowerCase()).join(" and a ")}`;
  }

  return (
    <div className="space-y-6">
      <p className="font-display text-4xl tracking-tight">
        {isRange && <span className="text-muted text-xl">From </span>}
        <Price piasters={variant?.price ?? lowest} />
      </p>

      {options.map((option) => (
        <OptionGroup
          key={option.key}
          option={option}
          selected={selection[option.key]}
          available={(value) =>
            isAvailable(variants, selection, option.key, value)
          }
          onSelect={(value) =>
            setSelection(select(variants, selection, option.key, value))
          }
        />
      ))}

      <p
        role="status"
        className={cn(
          "font-semibold",
          soldOut ? "text-danger" : variant ? "text-success" : "text-muted",
        )}
      >
        {status}
      </p>

      {!allSoldOut && (
        <form action={formAction} className="space-y-4">
          <input type="hidden" name="slug" value={slug} />
          <input type="hidden" name="variantId" value={variant?.id ?? ""} />
          <div className="flex items-end gap-3">
            <div className="w-24">
              <Select label="Quantity" name="quantity">
                {Array.from({ length: MAX_QUANTITY }, (_, index) => (
                  <option key={index}>{index + 1}</option>
                ))}
              </Select>
            </div>
            <Button
              type="submit"
              size="lg"
              loading={pending}
              disabled={!variant || soldOut}
              className="flex-1"
            >
              Add to cart
            </Button>
          </div>
          {/* The result belongs to the option it was sent for. */}
          {result && !pending && result.variantId === variant?.id && (
            <Alert tone={result.message ? "error" : "success"}>
              {result.message ?? (
                <>
                  Added. Items in your cart: {result.cartItemCount}.{" "}
                  <Link href="/cart" className="font-semibold underline">
                    View cart
                  </Link>
                </>
              )}
            </Alert>
          )}
        </form>
      )}
    </div>
  );
}
