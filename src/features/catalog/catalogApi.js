import { cache } from "react";
import { ApiError, apiRequest } from "@/lib/api";
import { toneAt } from "./tones";

const REVALIDATE_SECONDS = 60;

// 100 is the API's maximum page size.
export const getCategories = cache(async () => {
  const { data } = await apiRequest("/categories", {
    query: { limit: 100 },
    revalidate: REVALIDATE_SECONDS,
  });

  return data.categories
    .toSorted((a, b) => a.name.localeCompare(b.name))
    .map((category, index) => ({ ...category, tone: toneAt(index) }));
});

export const getProducts = async (query) => {
  const { data, meta } = await apiRequest("/products", {
    query,
    revalidate: REVALIDATE_SECONDS,
  });
  return { products: data.products, meta };
};

// Returns null when there is no such product, or it is no longer for sale.
export const getProduct = cache(async (slug) => {
  try {
    const { data } = await apiRequest(`/products/${encodeURIComponent(slug)}`, {
      revalidate: REVALIDATE_SECONDS,
    });
    return data.product;
  } catch (error) {
    // 400 means the slug is not even a valid one.
    if (error instanceof ApiError && [400, 404].includes(error.status)) {
      return null;
    }
    throw error;
  }
});

// Categories have no image of their own, so each one is shown through its
// newest product. Categories without products are left out.
export const getCategoryShowcase = cache(async () => {
  const categories = await getCategories();

  const showcase = await Promise.all(
    categories.map(async (category) => {
      const { products, meta } = await getProducts({
        category: category.slug,
        limit: 1,
      });
      return { ...category, product: products[0], total: meta.total };
    }),
  );

  return showcase.filter((category) => category.product);
});

export const categoryHref = (slug) =>
  `/products?${new URLSearchParams({ category: slug })}`;
