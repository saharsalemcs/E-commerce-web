import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { Button, buttonClass } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Price } from "@/components/ui/Price";
import { Skeleton } from "@/components/ui/Skeleton";
import { requireUser } from "@/features/auth/currentUser";
import { addImages, countPieces, getCart } from "@/features/cart/cartApi";
import { CartLine } from "@/features/cart/CartLine";
import { ClearCartButton } from "@/features/cart/ClearCartButton";
import { cn } from "@/lib/cn";

export const metadata = { title: "Your cart" };

function CartSkeleton() {
  return (
    <div role="status" aria-label="Loading your cart" className="space-y-6">
      <Skeleton className="h-12 w-64 rounded-full" />
      <Skeleton className="h-32 rounded-3xl" />
      <Skeleton className="h-32 rounded-3xl" />
    </div>
  );
}

function Summary({ subtotal, hasProblems }) {
  return (
    <section
      aria-labelledby="summary"
      className="bg-surface overflow-hidden rounded-3xl lg:sticky lg:top-32"
    >
      <div aria-hidden="true" className="awning" />
      <div className="space-y-4 p-6">
        <h2 id="summary" className="text-2xl font-bold">
          Summary
        </h2>
        <p className="flex items-baseline justify-between gap-4">
          <span>Subtotal</span>
          <Price piasters={subtotal} className="text-2xl" />
        </p>
        <p className="text-muted text-sm">
          {hasProblems
            ? "Items marked in red are not counted. Fix or remove them before you order."
            : "Delivery is added at checkout. You pay in cash when the order arrives."}
        </p>
        {hasProblems ? (
          <Button size="lg" disabled className="w-full">
            Checkout
          </Button>
        ) : (
          <Link
            href="/checkout"
            className={cn(buttonClass({ size: "lg" }), "w-full")}
          >
            Checkout
          </Link>
        )}
      </div>
    </section>
  );
}

async function CartContents() {
  await requireUser("/cart");
  const cart = await getCart();

  if (!cart) {
    return (
      <EmptyState
        title="Staff accounts have no cart"
        description="Sign in with a customer account to shop."
      />
    );
  }

  if (cart.items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Walk through the stalls and pick something."
        action={
          <Link href="/products" className={buttonClass()}>
            See all products
          </Link>
        }
      />
    );
  }

  const items = await addImages(cart.items);
  const pieces = countPieces(cart);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-bold sm:text-5xl">Your cart</h1>
        <ClearCartButton />
      </div>
      <p role="status" className="text-muted mt-2">
        {pieces} {pieces === 1 ? "item" : "items"}
      </p>
      <div className="mt-4 grid items-start gap-8 lg:grid-cols-[1fr_22rem] lg:gap-14">
        <ul className="divide-line divide-y">
          {items.map((item) => (
            <CartLine key={item.variantId} item={item} />
          ))}
        </ul>
        <Summary
          subtotal={cart.subtotal}
          hasProblems={items.some(({ available }) => !available)}
        />
      </div>
    </>
  );
}

export default function CartPage() {
  return (
    <Container className="pt-10">
      <Suspense fallback={<CartSkeleton />}>
        <CartContents />
      </Suspense>
    </Container>
  );
}
