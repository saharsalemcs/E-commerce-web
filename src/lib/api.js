import "server-only";
import { connection } from "next/server";

const API_URL = process.env.API_URL ?? "http://localhost:8000/api/v1";

export class ApiError extends Error {
  constructor(message, status, details = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

// Returns { data, meta } on success and throws ApiError otherwise.
// `revalidate` is how many seconds a public response may be reused; without it
// the API is asked every time.
export const apiRequest = async (
  path,
  { method = "GET", query, body, revalidate } = {},
) => {
  // Render at request time, so the build does not need a running API.
  await connection();

  const url = new URL(API_URL + path);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  }

  let response;
  try {
    response = await fetch(url, {
      method,
      headers: body && { "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
      ...(revalidate ? { next: { revalidate } } : { cache: "no-store" }),
    });
  } catch {
    throw new ApiError("Cannot reach the API.", 0);
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok || !payload?.success) {
    throw new ApiError(
      payload?.message ?? "Something went wrong.",
      response.status,
      payload?.details,
    );
  }

  return { data: payload.data, meta: payload.meta };
};
