"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { requestAsUser } from "@/features/auth/requestAsUser";
import { checkoutPath } from "@/features/checkout/checkoutPath";
import { pick, toFormState } from "@/lib/formState";
import { saveSession } from "@/lib/session";

const ADDRESSES_PAGE = "/account/addresses";

const addressPath = (addressId) =>
  `/users/me/addresses/${encodeURIComponent(addressId)}`;

export async function updateProfile(_state, formData) {
  const values = pick(formData, ["name", "phone"]);

  try {
    await requestAsUser("/account", "/users/me", {
      method: "PATCH",
      body: values,
    });
  } catch (error) {
    return toFormState(error, values);
  }
  refresh();
  return { values, success: "Your details were saved." };
}

export async function changePassword(_state, formData) {
  const body = pick(formData, [
    "currentPassword",
    "newPassword",
    "passwordConfirm",
  ]);

  try {
    const { data } = await requestAsUser(
      "/account/password",
      "/users/me/password",
      { method: "PATCH", body },
    );
    // Every earlier token stops working, this one included. The API sends a
    // new one, so the customer stays signed in here.
    await saveSession(data.token);
  } catch (error) {
    return toFormState(error);
  }
  return {
    success: "Your password was changed. Other devices were signed out.",
  };
}

export async function saveAddress(_state, formData) {
  const addressId = formData.get("addressId");
  const values = pick(formData, [
    "label",
    "recipientName",
    "phone",
    "governorate",
    "city",
    "street",
    "building",
    "apartment",
    "notes",
  ]);
  // The API takes an optional field with a text, or not at all.
  const { apartment, notes, ...body } = values;
  if (apartment.trim()) body.apartment = apartment;
  if (notes.trim()) body.notes = notes;

  let saved;
  try {
    const { data } = await requestAsUser(
      ADDRESSES_PAGE,
      addressId ? addressPath(addressId) : "/users/me/addresses",
      { method: addressId ? "PATCH" : "POST", body },
    );
    saved = data.address;
  } catch (error) {
    return toFormState(error, values);
  }
  redirect(
    formData.get("from") === "checkout"
      ? checkoutPath({ address: saved._id, coupon: formData.get("coupon") })
      : ADDRESSES_PAGE,
  );
}

const changeAddress = async (formData, options) => {
  let message;
  try {
    await requestAsUser(
      ADDRESSES_PAGE,
      addressPath(formData.get("addressId")),
      options,
    );
  } catch (error) {
    ({ message } = toFormState(error));
  }
  refresh();
  return { message };
};

export async function makeDefaultAddress(_state, formData) {
  return changeAddress(formData, {
    method: "PATCH",
    body: { isDefault: true },
  });
}

export async function deleteAddress(_state, formData) {
  return changeAddress(formData, { method: "DELETE" });
}
