"use client";

import { useActionState } from "react";
import { cn } from "@/lib/cn";
import { Alert } from "./Alert";
import { Button } from "./Button";
import { Input, Select } from "./Field";

// A form described by a list of fields. `action` is a Server Action that
// returns what toFormState() builds, or { success } with a message.
export function ActionForm({
  action,
  fields,
  submitLabel,
  hidden = {},
  className,
}) {
  const [state, formAction, pending] = useActionState(action, null);

  const renderField = ({ options, ...field }) => {
    const props = {
      required: true,
      ...field,
      defaultValue: state?.values?.[field.name] ?? field.defaultValue,
      error: state?.errors?.[field.name],
    };

    if (!options) return <Input key={field.name} {...props} />;

    return (
      // React resets the form after the action, and a select goes back to its
      // first value. The key gives it a new start with the right one.
      <Select key={`${field.name}-${props.defaultValue}`} {...props}>
        <option value="">Choose</option>
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
    );
  };

  return (
    <form action={formAction} className="space-y-5">
      {state?.message && <Alert>{state.message}</Alert>}
      {state?.success && !pending && (
        <Alert tone="success">{state.success}</Alert>
      )}
      {Object.entries(hidden).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <div className={cn("grid items-start gap-4", className)}>
        {fields.map(renderField)}
      </div>
      <Button type="submit" size="lg" loading={pending} className="w-full">
        {submitLabel}
      </Button>
    </form>
  );
}
