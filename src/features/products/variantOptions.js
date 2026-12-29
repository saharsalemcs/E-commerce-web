const DIMENSIONS = [
  { key: "size", label: "Size" },
  { key: "color", label: "Color" },
];

// The choices the customer has to make. A product sold in one form has none.
export const getOptions = (variants) =>
  DIMENSIONS.map((dimension) => ({
    ...dimension,
    values: [...new Set(variants.map((variant) => variant[dimension.key]))],
  })).filter(({ values }) => values.some((value) => value !== null));

const matches = (variant, selection) =>
  Object.entries(selection).every(([key, value]) => variant[key] === value);

// A choice with a single possible value is made for the customer.
export const initialSelection = (options) =>
  Object.fromEntries(
    options
      .filter(({ values }) => values.length === 1)
      .map(({ key, values }) => [key, values[0]]),
  );

// Not every size comes in every color. When the new choice does not exist
// with the earlier ones, the earlier ones are dropped.
export const select = (variants, selection, key, value) => {
  const next = { ...selection, [key]: value };
  return variants.some((variant) => matches(variant, next))
    ? next
    : { [key]: value };
};

export const isAvailable = (variants, selection, key, value) =>
  variants.some(
    (variant) =>
      variant.inStock && matches(variant, { ...selection, [key]: value }),
  );

// Undefined until every choice is made.
export const findVariant = (variants, options, selection) =>
  options.every(({ key }) => key in selection)
    ? variants.find((variant) => matches(variant, selection))
    : undefined;
