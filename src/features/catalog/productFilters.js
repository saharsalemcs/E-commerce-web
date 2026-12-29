// The URL is the only place where filters live, so refresh, back and shared
// links all keep them. Prices are in piasters, as in the API.

export const SORT_OPTIONS = [
  { value: "relevance", label: "Best match", needsSearch: true },
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price, low to high" },
  { value: "price_desc", label: "Price, high to low" },
];

const MAX_TEXT_LENGTH = 100;

const text = (value) =>
  (Array.isArray(value) ? value[0] : (value ?? ""))
    .trim()
    .slice(0, MAX_TEXT_LENGTH) || undefined;

const positiveInt = (value) => {
  const number = Number(text(value));
  return Number.isSafeInteger(number) && number > 0 ? number : undefined;
};

// Best match is the default for a search, newest for everything else.
export const defaultSort = (q) => (q ? "relevance" : "newest");

// People edit URLs by hand: anything the API would reject is dropped here.
export const parseFilters = (params) => {
  const q = text(params.q);
  let minPrice = positiveInt(params.minPrice);
  let maxPrice = positiveInt(params.maxPrice);
  if (minPrice && maxPrice && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }

  const sort = SORT_OPTIONS.find(
    ({ value, needsSearch }) =>
      value === text(params.sort) && (!needsSearch || q),
  );

  return {
    q,
    category: text(params.category)?.toLowerCase(),
    minPrice,
    maxPrice,
    inStock: text(params.inStock) === "true" || undefined,
    sort: sort?.value ?? defaultSort(q),
    page: positiveInt(params.page) ?? 1,
  };
};

// Builds the URL for `filters` with `changes` applied. Any change other than
// the page itself goes back to page 1.
export const filtersHref = (filters, changes = {}) => {
  const next = { ...filters, page: 1, ...changes };
  if (next.sort === "relevance" && !next.q) next.sort = undefined;

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(next)) {
    if (!value) continue;
    if (key === "page" && value === 1) continue;
    if (key === "sort" && value === defaultSort(next.q)) continue;
    params.set(key, value);
  }
  return params.size > 0 ? `/products?${params}` : "/products";
};
