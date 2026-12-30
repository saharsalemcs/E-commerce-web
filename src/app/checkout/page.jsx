import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { buttonClass } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Price } from "@/components/ui/Price";
import { Skeleton } from "@/components/ui/Skeleton";
import { getAddresses, MAX_ADDRESSES } from "@/features/account/addressApi";
import { governorateLabel } from "@/features/account/governorates";
import { requireUser } from "@/features/auth/currentUser";
import { addImages, getCart } from "@/features/cart/cartApi";
import { getQuote } from "@/features/checkout/checkoutApi";
import { CheckoutForm } from "@/features/checkout/CheckoutForm";
import { checkoutPath } from "@/features/checkout/checkoutPath";
import { ProductImage } from "@/features/products/ProductImage";

export const metadata = { title: "Checkout" };

const text = (value) => (typeof value === "string" ? value.trim() : "");

const newAddressPath = (coupon) =>
  `/account/addresses/new?${new URLSearchParams({
    from: "checkout",
    ...(coupon && { coupon }),
  })}`;

function CheckoutSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading checkout"
      className="mt-8 grid gap-8 lg:grid-cols-[1fr_24rem] lg:gap-14"
    >
      <Skeleton className="h-80 rounded-3xl" />
      <Skeleton className="h-80 rounded-3xl" />
    </div>
  );
}

function Items({ items }) {
  return (
    <section aria-labelledby="items">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="items" className="text-2xl font-bold">
          Your items
        </h2>
        <Link
          href="/cart"
          className="font-semibold underline underline-offset-4"
        >
          Change
        </Link>
      </div>
      <ul className="divide-line mt-2 divide-y">
        {items.map((item) => (
          <li key={item.variantId} className="flex items-center gap-4 py-4">
            <ProductImage
              src={item.image}
              alt=""
              className="bg-surface size-16 shrink-0 rounded-xl p-1"
            />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{item.productTitle}</p>
              <p className="text-muted text-sm">
                {[item.size, item.color, `Quantity ${item.quantity}`]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            </div>
            <Price piasters={item.lineTotal} />
          </li>
        ))}
      </ul>
    </section>
  );
}

async function CheckoutContents({ searchParams }) {
  const params = await searchParams;
  const coupon = text(params.coupon).toUpperCase();
  await requireUser(checkoutPath({ address: text(params.address), coupon }));

  const [cart, addresses] = await Promise.all([getCart(), getAddresses()]);

  if (!cart) {
    return (
      <EmptyState
        title="Staff accounts cannot order"
        description="Sign in with a customer account to shop."
      />
    );
  }
  // The cart page explains an empty cart and items with a problem.
  if (
    cart.items.length === 0 ||
    cart.items.some(({ available }) => !available)
  ) {
    redirect("/cart");
  }

  if (addresses.length === 0) {
    return (
      <EmptyState
        title="Where should we deliver?"
        description="Add an address to see the delivery fee and place your order."
        action={
          <Link href={newAddressPath(coupon)} className={buttonClass()}>
            Add an address
          </Link>
        }
      />
    );
  }

  // Without a valid choice, the default address: it comes first.
  const address =
    addresses.find(({ _id }) => _id === params.address) ?? addresses[0];
  const { quote, couponError, problem } = await getQuote(
    address._id,
    coupon || undefined,
  );
  const items = await addImages(quote?.items ?? cart.items);

  return (
    <CheckoutForm
      addresses={addresses}
      addressId={address._id}
      coupon={coupon}
      couponError={couponError}
      quote={quote}
      // The API names the governorate by its code.
      problem={problem?.replace(
        address.governorate,
        governorateLabel(address.governorate),
      )}
      addHref={addresses.length < MAX_ADDRESSES && newAddressPath(coupon)}
    >
      <Items items={items} />
    </CheckoutForm>
  );
}

export default function CheckoutPage({ searchParams }) {
  return (
    <Container className="pt-10">
      <h1 className="text-4xl font-bold sm:text-5xl">Checkout</h1>
      <Suspense fallback={<CheckoutSkeleton />}>
        <CheckoutContents searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
