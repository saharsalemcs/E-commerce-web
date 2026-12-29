// Join class names, skipping false and empty values.
export const cn = (...classes) => classes.filter(Boolean).join(" ");
