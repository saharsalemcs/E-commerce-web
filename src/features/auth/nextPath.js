const ORIGIN = "http://internal";

// Where to go after signing in. The value comes from the URL, so anything that
// leads to another site is replaced: otherwise a link to our own login page
// could send the customer to a fake one.
export const safeNextPath = (value) => {
  if (typeof value !== "string" || !value.startsWith("/")) return "/";
  if (!URL.canParse(value, ORIGIN)) return "/";

  const url = new URL(value, ORIGIN);
  return url.origin === ORIGIN && !url.pathname.startsWith("//")
    ? url.pathname + url.search
    : "/";
};

export const withNext = (path, next) =>
  next === "/" ? path : `${path}?${new URLSearchParams({ next })}`;
