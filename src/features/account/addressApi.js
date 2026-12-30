import "server-only";
import { ApiError, apiRequest } from "@/lib/api";
import { getToken } from "@/lib/session";

// The API's own limit per customer.
export const MAX_ADDRESSES = 10;

// The default address comes first.
export const getAddresses = async () => {
  const { data } = await apiRequest("/users/me/addresses", {
    token: await getToken(),
  });
  return data.addresses;
};

// Null when the customer has no such address.
export const getAddress = async (addressId) => {
  try {
    const { data } = await apiRequest(
      `/users/me/addresses/${encodeURIComponent(addressId)}`,
      { token: await getToken() },
    );
    return data.address;
  } catch (error) {
    if (error instanceof ApiError && [400, 404].includes(error.status)) {
      return null;
    }
    throw error;
  }
};
