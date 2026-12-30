import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { ApiError, apiRequest } from "@/lib/api";
import { getToken } from "@/lib/session";
import { withNext } from "./nextPath";

// Null when nobody is signed in, or when the API no longer accepts the token
// (expired, password changed, account deactivated).
export const getCurrentUser = cache(async () => {
  const token = await getToken();
  if (!token) return null;

  try {
    const { data } = await apiRequest("/users/me", { token });
    return data.user;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
});

// For protected pages. `path` is the page to come back to.
export const requireUser = async (path) =>
  (await getCurrentUser()) ?? redirect(withNext("/login", path));
