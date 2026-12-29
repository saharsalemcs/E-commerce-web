import { useId } from "react";
import { cn } from "@/lib/cn";

const control =
  "h-12 w-full rounded-xl border bg-white px-3 text-sm placeholder:text-muted";

function FieldShell({ id, label, error, children }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-danger text-sm">
          {error}
        </p>
      )}
    </div>
  );
}

const controlProps = (id, error, className) => ({
  id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
  className: cn(control, error ? "border-danger" : "border-line", className),
});

export function Input({ label, error, className, ...props }) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error}>
      <input {...props} {...controlProps(id, error, className)} />
    </FieldShell>
  );
}

export function Select({ label, error, className, children, ...props }) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error}>
      <select {...props} {...controlProps(id, error, className)}>
        {children}
      </select>
    </FieldShell>
  );
}
