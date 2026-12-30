import "server-only";
import { cookies } from "next/headers";

const COOKIE_NAME = "session";

// `exp` is only read to give the cookie the same end date as the token. The API
// is the one that verifies the token, on every request.
const readExpiry = (token) => {
  const payload = Buffer.from(token.split(".")[1], "base64url").toString();
  return new Date(JSON.parse(payload).exp * 1000);
};

export const getToken = async () => (await cookies()).get(COOKIE_NAME)?.value;

// Next.js allows saving and clearing in Server Actions only, not while rendering.
export const saveSession = async (token) => {
  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: readExpiry(token),
  });
};

export const clearSession = async () => {
  (await cookies()).delete(COOKIE_NAME);
};
