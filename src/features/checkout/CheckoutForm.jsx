"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useOptimistic, useTransition } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";
import { AddressLines } from "@/features/account/AddressLines";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { placeOrder } from "./checkoutActions";
import { checkoutPath } from "./checkoutPath";
import { Totals } from "./Totals";

const linkClass = "font-semibold underline underline-offset-4";

function AddressPicker({ addresses, selected, onSelect, addHref }) {
  return (
    <fieldset>
      <legend className="font-display text-2xl font-bold">Deliver to</legend>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {addresses.map((address) => {
          const checked = address._id === selected;
          return (
            <label
              key={address._id}
              className={cn(
                "has-focus-visible:outline-brand flex cursor-pointer gap-3 rounded-3xl border-2 p-5 transition has-focus-visible:outline-2 has-focus-visible:outline-offset-2",
                checked ? "border-brand" : "border-line hover:border-ink/40",
              )}
            >
              <input
                type="radio"
                name="address"
                checked={checked}
                onChange={() => onSelect(address._id)}
                className="accent-brand mt-1 size-4 shrink-0"
              />
              <span className="min-w-0 space-y-1">
                <span className="block font-bold break-words">
                  {address.label}
                </span>
                <AddressLines address={address} />
              </span>
            </label>
          );
        })}
      </div>
      {addHref && (
        <Link href={addHref} className={cn(linkClass, "mt-4 inline-block")}>
          Add another address
        </Link>
      )}
    </fieldset>
  );
}

function CouponForm({ coupon, error, pending, onApply }) {
  if (coupon && !error) {
    return (
      <p className="flex items-center justify-between gap-4">
        <span>
          Coupon <strong>{coupon}</strong> applied
        </span>
        <button
          type="button"
          disabled={pending}
          onClick={() => onApply("")}
          className={cn(linkClass, "cursor-pointer py-1 text-sm")}
        >
          Remove
        </button>
      </p>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const code = new FormData(event.currentTarget).get("coupon");
        onApply(code.trim().toUpperCase());
      }}
      className="grid grid-cols-[1fr_auto] items-start gap-2"
    >
      <Input
        label="Coupon code"
        name="coupon"
        defaultValue={coupon}
        error={error}
        required
        maxLength={20}
        autoComplete="off"
        className="uppercase"
      />
      <Button
        type="submit"
        variant="outline"
        disabled={pending}
        className="mt-6 h-12"
      >
        Apply
      </Button>
    </form>
  );
}

// `children` is the list of items.
export function CheckoutForm({
  addresses,
  addressId,
  coupon,
  couponError,
  quote,
  problem,
  addHref,
  children,
}) {
  const router = useRouter();
  const [updating, startUpdate] = useTransition();
  const [selected, showSelected] = useOptimistic(addressId);
  const [state, orderAction, ordering] = useActionState(placeOrder, null);
  const pending = updating || ordering;

  // The server prices every choice again. Until its answer is here the summary
  // belongs to the old choice, so the order button stays off.
  const choose = (choice) =>
    startUpdate(() => {
      showSelected(choice.address);
      router.replace(checkoutPath(choice), { scroll: false });
    });

  return (
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_24rem] lg:gap-14">
      <div className="min-w-0 space-y-10">
        <AddressPicker
          addresses={addresses}
          selected={selected}
          onSelect={(address) => choose({ address, coupon })}
          addHref={addHref}
        />
        <section aria-labelledby="payment">
          <h2 id="payment" className="text-2xl font-bold">
            Payment
          </h2>
          <p className="mt-2">
            <strong>Cash on delivery.</strong> You pay the driver when the order
            arrives.
          </p>
        </section>
        {children}
      </div>

      <section
        aria-labelledby="summary"
        aria-busy={pending}
        className="bg-surface overflow-hidden rounded-3xl lg:sticky lg:top-32"
      >
        <div aria-hidden="true" className="awning" />
        <div className="space-y-5 p-6">
          <h2 id="summary" className="text-2xl font-bold">
            Summary
          </h2>
          {state?.message && !pending && <Alert>{state.message}</Alert>}
          {quote ? (
            <>
              <CouponForm
                key={`${coupon}-${couponError}`}
                coupon={coupon}
                error={couponError}
                pending={pending}
                onApply={(code) => choose({ address: selected, coupon: code })}
              />
              <div className={cn("transition", updating && "opacity-40")}>
                <Totals amounts={quote} />
              </div>
              <form action={orderAction}>
                <input type="hidden" name="addressId" value={addressId} />
                <input
                  type="hidden"
                  name="couponCode"
                  value={quote.coupon?.code ?? ""}
                />
                <input type="hidden" name="expectedTotal" value={quote.total} />
                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  loading={ordering}
                  disabled={updating}
                  className="w-full"
                >
                  Place order for {formatPrice(quote.total)}
                </Button>
              </form>
            </>
          ) : (
            <Alert>{problem}</Alert>
          )}
        </div>
      </section>
    </div>
  );
}
