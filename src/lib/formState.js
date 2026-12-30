import { ApiError } from "./api";

// Only the named fields: a form also carries values of Next.js itself.
export const pick = (formData, names) =>
  Object.fromEntries(names.map((name) => [name, formData.get(name) ?? ""]));

const messageFor = ({ status, message }) => {
  if (status === 0 || status >= 500) {
    return "The store is not responding right now. Try again in a moment.";
  }
  return message;
};

// Turns an API error into what a form shows: one message, or one error per
// field. `values` refills the form. Never put a password in it.
export const toFormState = (error, values = {}) => {
  if (!(error instanceof ApiError)) throw error;

  // The API names a field "body.email".
  const errors = Object.fromEntries(
    error.details.map(({ field, message }) => [
      field?.replace(/^body\./, ""),
      message,
    ]),
  );

  const duplicate = /^Duplicate value for: (\w+)$/.exec(error.message)?.[1];
  if (duplicate) errors[duplicate] = `This ${duplicate} is already registered.`;

  return {
    values,
    errors,
    message:
      Object.keys(errors).length > 0
        ? "Check the marked fields."
        : messageFor(error),
  };
};
