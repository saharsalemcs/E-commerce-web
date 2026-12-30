import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { buttonClass } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { AddressLines } from "@/features/account/AddressLines";
import { requireUser } from "@/features/auth/currentUser";
import { getOrder } from "@/features/checkout/checkoutApi";
import { Totals } from "@/features/checkout/Totals";

export const metadata = { title: "Order placed" };

export default async function OrderPlacedPage({ params }) {
  const { orderId } = await params;
  await requireUser(`/checkout/success/${orderId}`);
  const order = (await getOrder(orderId)) ?? notFound();

  return (
    <Container className="pt-10">
      <div className="max-w-3xl">
        <CircleCheck aria-hidden="true" className="text-success size-12" />
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
          Your order is placed
        </h1>
        <p className="mt-3 text-lg">
          Order <strong className="break-words">{order.orderNumber}</strong>.
          Have <Price piasters={order.total} /> ready in cash when it arrives.
        </p>

        <div className="bg-surface mt-8 overflow-hidden rounded-3xl">
          <div aria-hidden="true" className="awning" />
          <div className="space-y-6 p-6 sm:p-8">
            <ul className="divide-line divide-y">
              {order.items.map((item) => (
                <li
                  key={item.variantId}
                  className="flex justify-between gap-4 py-3 first:pt-0"
                >
                  <div className="min-w-0">
                    <p className="font-semibold">{item.title}</p>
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
            <Totals amounts={order} />
            <section aria-labelledby="delivery">
              <h2 id="delivery" className="mb-2 text-xl font-bold">
                Deliver to
              </h2>
              <AddressLines address={order.shippingAddress} />
            </section>
          </div>
        </div>

        <Link
          href="/products"
          className={`${buttonClass({ size: "lg" })} mt-8`}
        >
          Continue shopping
        </Link>
      </div>
    </Container>
  );
}
