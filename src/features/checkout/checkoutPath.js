// The chosen address and coupon live in the URL, so they survive a refresh, a
// login, and a visit to the address form.
export const checkoutPath = ({ address, coupon } = {}) => {
  const query = new URLSearchParams();
  if (address) query.set("address", address);
  if (coupon) query.set("coupon", coupon);
  return query.size > 0 ? `/checkout?${query}` : "/checkout";
};
