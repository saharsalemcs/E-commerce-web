"use server";

import { refresh } from "next/cache";
import { requestAsUser } from "@/features/auth/requestAsUser";
import { toFormState } from "@/lib/formState";

const MESSAGES = {
  403: "Staff accounts cannot shop. Use a customer account.",
  404: "This item is no longer available.",
};

// Returns { data } or { message }.
const callCart = async (returnTo, path, options) => {
  let result;
  try {
    result = await requestAsUser(returnTo, `/cart${path}`, options);
  } catch (error) {
    const { message } = toFormState(error);
    result = { message: MESSAGES[error.status] ?? message };
  }
  // Also after an error: an out of date cart on the screen is often the reason.
  refresh();
  return result;
};

const itemPath = (formData) =>
  `/items/${encodeURIComponent(formData.get("variantId"))}`;

export async function addToCart(_state, formData) {
  const slug = String(formData.get("slug"));
  const variantId = String(formData.get("variantId"));

  // Back to the same product with the same choice after signing in.
  const query = new URLSearchParams({ variant: variantId });
  const { data, message } = await callCart(
    `/products/${encodeURIComponent(slug)}?${query}`,
    "/items",
    {
      method: "POST",
      body: { variantId, quantity: Number(formData.get("quantity")) },
    },
  );

  return { variantId, message, cartItemCount: data?.cartItemCount };
}

export async function updateQuantity(_state, formData) {
  const { message } = await callCart("/cart", itemPath(formData), {
    method: "PATCH",
    body: { quantity: Number(formData.get("quantity")) },
  });
  return { message };
}

export async function removeItem(_state, formData) {
  const { message } = await callCart("/cart", itemPath(formData), {
    method: "DELETE",
  });
  return { message };
}

export async function clearCart() {
  const { message } = await callCart("/cart", "", { method: "DELETE" });
  return { message };
}
