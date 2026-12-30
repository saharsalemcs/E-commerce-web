import "server-only";
import { cache } from "react";
import { getProduct } from "@/features/catalog/catalogApi";
import { ApiError, apiRequest } from "@/lib/api";
import { getToken } from "@/lib/session";

// Null when this visitor has no cart: signed out, or a staff account.
export const getCart = cache(async () => {
  const token = await getToken();
  if (!token) return null;

  try {
    const { data } = await apiRequest("/cart", { token });
    return data.cart;
  } catch (error) {
    if (error instanceof ApiError && [401, 403].includes(error.status)) {
      return null;
    }
    throw error;
  }
});

export const countPieces = (cart) =>
  cart?.items.reduce((sum, { quantity }) => sum + quantity, 0) ?? 0;

// Cart lines come without a picture, so it is read from the product. A missing
// picture must not hide the cart.
export const addImages = (items) =>
  Promise.all(
    items.map(async (item) => {
      const product =
        item.productSlug &&
        (await getProduct(item.productSlug).catch(() => null));
      return { ...item, image: product?.images[0] };
    }),
  );
