"use server";

import { refresh } from "next/cache";
import { redirect, RedirectType } from "next/navigation";
import { requestAsUser } from "@/features/auth/requestAsUser";
import { ApiError } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { checkoutPath } from "./checkoutPath";

const explain = (error, expectedTotal) => {
  // The order may exist even though its answer never arrived.
  if (error.status === 0 || error.status >= 500) {
    return "We could not confirm your order. Open your cart before you try again: if it is empty, the order was placed.";
  }

  const newTotal = error.details.find(
    ({ field }) => field === "body.expectedTotal",
  )?.total;
  if (newTotal !== undefined) {
    return `The total changed from ${formatPrice(expectedTotal)} to ${formatPrice(newTotal)}. Nothing was ordered. Check the summary, then place the order again.`;
  }
  return `${error.message}. Nothing was ordered.`;
};

export async function placeOrder(_state, formData) {
  const addressId = String(formData.get("addressId"));
  const couponCode = formData.get("couponCode") || undefined;
  // The total the customer saw. The API refuses the order if it is different.
  const expectedTotal = Number(formData.get("expectedTotal"));

  let orderId;
  try {
    const { data } = await requestAsUser(
      checkoutPath({ address: addressId, coupon: couponCode }),
      "/orders",
      {
        method: "POST",
        body: { addressId, couponCode, expectedTotal, paymentMethod: "cod" },
      },
    );
    orderId = data.order._id;
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    // Read the quote again. With the API down there is nothing to read.
    if (error.status > 0 && error.status < 500) refresh();
    return { message: explain(error, expectedTotal) };
  }

  // The header still shows the old cart.
  refresh();
  // Replace: going back must not lead to a checkout that is already done.
  redirect(`/checkout/success/${orderId}`, RedirectType.replace);
}
