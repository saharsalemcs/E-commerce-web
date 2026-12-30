import "server-only";
import { redirect } from "next/navigation";
import { ApiError, apiRequest } from "@/lib/api";
import { getToken } from "@/lib/session";

const requestQuote = async (addressId, couponCode) => {
  const { data } = await apiRequest("/checkout/quote", {
    method: "POST",
    token: await getToken(),
    body: { addressId, couponCode },
  });
  return data.quote;
};

const isAbout = (error, field) =>
  error.details.some((detail) => detail.field?.includes(field));

// Returns { quote, couponError } or { problem } when nothing can be ordered to
// this address. A refused coupon still gives a quote, without the coupon.
export const getQuote = async (addressId, couponCode) => {
  try {
    return { quote: await requestQuote(addressId, couponCode) };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;

    if (couponCode && isAbout(error, "couponCode")) {
      return { ...(await getQuote(addressId)), couponError: error.message };
    }
    // The cart page shows which item it is and how to fix it.
    if (isAbout(error, "cart.items")) redirect("/cart");
    if (error.status === 409) return { problem: error.message };
    throw error;
  }
};

// Null when the customer has no such order.
export const getOrder = async (orderId) => {
  try {
    const { data } = await apiRequest(
      `/users/me/orders/${encodeURIComponent(orderId)}`,
      { token: await getToken() },
    );
    return data.order;
  } catch (error) {
    if (error instanceof ApiError && [400, 404].includes(error.status)) {
      return null;
    }
    throw error;
  }
};
