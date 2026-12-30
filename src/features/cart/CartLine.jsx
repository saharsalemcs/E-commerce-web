"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { ProductImage } from "@/features/products/ProductImage";
import { cn } from "@/lib/cn";
import { removeItem, updateQuantity } from "./cartActions";
import { MAX_QUANTITY } from "./constants";

function StepButton({ quantity, label, disabled, children }) {
  return (
    <button
      type="submit"
      name="quantity"
      value={quantity}
      aria-label={label}
      disabled={disabled}
      className="hover:bg-surface grid size-11 cursor-pointer place-items-center rounded-full transition disabled:cursor-not-allowed disabled:opacity-30"
    >
      {children}
    </button>
  );
}

const problemText = ({ issue, availableQuantity }) => {
  if (issue !== "insufficient_stock") {
    return "This item is no longer sold. Remove it to continue.";
  }
  return availableQuantity === 0
    ? "Sold out. Remove it to continue."
    : `Only ${availableQuantity} left.`;
};

export function CartLine({ item }) {
  const [updated, updateAction, updating] = useActionState(
    updateQuantity,
    null,
  );
  const [removed, removeAction, removing] = useActionState(removeItem, null);

  const { variantId, productTitle, productSlug, image, quantity } = item;
  const { available, unitPrice, lineTotal, availableQuantity } = item;

  const title = productTitle ?? "Removed product";
  const options = [item.size, item.color].filter(Boolean).join(", ");
  const pending = updating || removing;
  const error = updated?.message ?? removed?.message;
  const canReduce = !available && availableQuantity > 0;

  return (
    <li
      aria-busy={pending}
      className={cn(
        "flex gap-4 py-6 transition-opacity sm:gap-6",
        pending && "opacity-50",
      )}
    >
      <ProductImage
        src={image}
        alt=""
        className={cn(
          "bg-surface size-24 shrink-0 rounded-2xl p-2 sm:size-32",
          !available && "opacity-50 grayscale",
        )}
      />

      <div className="min-w-0 flex-1 space-y-3">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-1">
          <div>
            <h2 className="font-sans font-semibold tracking-normal">
              {/* A product that is no longer sold has no page. */}
              {unitPrice === undefined ? (
                title
              ) : (
                <Link
                  href={`/products/${productSlug}`}
                  className="hover:underline"
                >
                  {title}
                </Link>
              )}
            </h2>
            {options && <p className="text-muted text-sm">{options}</p>}
            {unitPrice !== undefined && quantity > 1 && (
              <p className="text-muted text-sm">
                <Price piasters={unitPrice} className="font-normal" /> each
              </p>
            )}
          </div>
          {available && <Price piasters={lineTotal} className="text-lg" />}
        </div>

        {!available && (
          <p className="text-danger font-semibold">{problemText(item)}</p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          {(available || canReduce) && (
            <form action={updateAction}>
              <input type="hidden" name="variantId" value={variantId} />
              {available ? (
                <div
                  role="group"
                  aria-label={`Quantity of ${title}`}
                  className="border-ink/25 flex items-center rounded-full border"
                >
                  <StepButton
                    quantity={quantity - 1}
                    label="One less"
                    disabled={pending || quantity <= 1}
                  >
                    <Minus aria-hidden="true" className="size-4" />
                  </StepButton>
                  <span className="min-w-6 text-center font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <StepButton
                    quantity={quantity + 1}
                    label="One more"
                    disabled={pending || quantity >= MAX_QUANTITY}
                  >
                    <Plus aria-hidden="true" className="size-4" />
                  </StepButton>
                </div>
              ) : (
                <Button
                  type="submit"
                  size="sm"
                  name="quantity"
                  value={availableQuantity}
                  disabled={pending}
                >
                  Change {quantity} to {availableQuantity}
                </Button>
              )}
            </form>
          )}

          <form action={removeAction}>
            <input type="hidden" name="variantId" value={variantId} />
            <button
              type="submit"
              disabled={pending}
              aria-label={`Remove ${title}`}
              className="text-muted hover:text-danger flex h-11 cursor-pointer items-center gap-2 rounded-full px-2 text-sm font-semibold transition"
            >
              <Trash2 aria-hidden="true" className="size-4" />
              Remove
            </button>
          </form>
        </div>

        {error && !pending && <Alert>{error}</Alert>}
      </div>
    </li>
  );
}
