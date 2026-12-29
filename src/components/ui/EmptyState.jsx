import { PackageOpen } from "lucide-react";

export function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center gap-2 py-12 text-center">
      <PackageOpen aria-hidden="true" className="text-muted size-10" />
      <h2 className="text-2xl font-bold">{title}</h2>
      {description && <p className="text-muted max-w-sm">{description}</p>}
      {action}
    </div>
  );
}
