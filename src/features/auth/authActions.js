"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { apiRequest } from "@/lib/api";
import { pick, toFormState } from "@/lib/formState";
import { clearSession, saveSession } from "@/lib/session";
import { safeNextPath } from "./nextPath";

// The API limits these requests per IP. Without this header it would count all
// customers as one, because they all reach it through this server.
const postAuth = async (path, body) => {
  const clientIp = (await headers()).get("x-forwarded-for");
  const { data } = await apiRequest(`/auth/${path}`, {
    method: "POST",
    body,
    headers: clientIp ? { "X-Forwarded-For": clientIp } : undefined,
  });
  return data;
};

export async function login(_state, formData) {
  const body = pick(formData, ["email", "password"]);

  try {
    const { token } = await postAuth("login", body);
    await saveSession(token);
  } catch (error) {
    return toFormState(error, { email: body.email });
  }
  // Outside the try block: redirect() works by throwing.
  redirect(safeNextPath(formData.get("next")));
}

export async function register(_state, formData) {
  const profile = pick(formData, ["name", "email", "phone"]);
  const passwords = pick(formData, ["password", "passwordConfirm"]);

  try {
    const { token } = await postAuth("register", { ...profile, ...passwords });
    await saveSession(token);
  } catch (error) {
    return toFormState(error, profile);
  }
  redirect(safeNextPath(formData.get("next")));
}

export async function forgotPassword(_state, formData) {
  const body = pick(formData, ["email"]);

  try {
    await postAuth("forgot-password", body);
  } catch (error) {
    return toFormState(error, body);
  }
  redirect("/reset-password?sent=1");
}

export async function resetPassword(_state, formData) {
  const body = pick(formData, ["token", "newPassword", "passwordConfirm"]);

  try {
    await postAuth("reset-password", body);
  } catch (error) {
    return toFormState(error, { token: body.token });
  }
  // The API refuses tokens issued before the password change.
  await clearSession();
  redirect("/login?reset=1");
}

export async function logout() {
  await clearSession();
  redirect("/");
}
