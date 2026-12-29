const money = new Intl.NumberFormat("en-EG", {
  style: "currency",
  currency: "EGP",
  trailingZeroDisplay: "stripIfInteger",
});

const date = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "Africa/Cairo",
});

// The API sends money as integer piasters.
export const formatPrice = (piasters) => money.format(piasters / 100);

export const formatDate = (iso) => date.format(new Date(iso));
