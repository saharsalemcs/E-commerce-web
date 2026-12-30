import "server-only";
import { redirect } from "next/navigation";
import { ApiError, apiRequest } from "@/lib/api";
import { clearSession, getToken } from "@/lib/session";
import { withNext } from "./nextPath";

// For Server Actions. A visitor who is not signed in, or whose session ended,
// is sent to the login page and comes back to `returnTo`. redirect() works by
// throwing, so a caller that catches errors must let anything but ApiError pass.
export const requestAsUser = async (returnTo, path, options) => {
  const token = await getToken();

  if (token) {
    try {
      return await apiRequest(path, { ...options, token });
    } catch (error) {
      if (!(error instanceof ApiError) || error.status !== 401) throw error;
      await clearSession();
    }
  }

  redirect(withNext("/login", returnTo));
};
