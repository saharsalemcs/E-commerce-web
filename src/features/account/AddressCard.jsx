"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { deleteAddress, makeDefaultAddress } from "./accountActions";
import { AddressLines } from "./AddressLines";

const actionClass =
  "cursor-pointer py-1 font-semibold underline underline-offset-4 hover:no-underline";

export function AddressCard({ address }) {
  const [chosen, chooseAction, choosing] = useActionState(
    makeDefaultAddress,
    null,
  );
  const [deleted, deleteAction, deleting] = useActionState(deleteAddress, null);

  const { _id: id, label, isDefault } = address;
  const pending = choosing || deleting;
  const error = chosen?.message ?? deleted?.message;

  return (
    <li
      aria-busy={pending}
      className={cn(
        "flex flex-col gap-4 rounded-3xl border-2 p-6 transition",
        isDefault ? "border-brand" : "border-line",
        pending && "opacity-50",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold break-words">{label}</h2>
        {isDefault && <Badge tone="success">Default</Badge>}
      </div>
      <AddressLines address={address} />
      <div className="flex flex-wrap gap-x-5 text-sm">
        <Link
          href={`/account/addresses/${id}`}
          aria-label={`Edit ${label}`}
          className={actionClass}
        >
          Edit
        </Link>
        {!isDefault && (
          <form action={chooseAction}>
            <input type="hidden" name="addressId" value={id} />
            <button type="submit" disabled={pending} className={actionClass}>
              Make default
            </button>
          </form>
        )}
        <form
          action={deleteAction}
          onSubmit={(event) => {
            if (!window.confirm(`Delete the address "${label}"?`)) {
              event.preventDefault();
            }
          }}
        >
          <input type="hidden" name="addressId" value={id} />
          <button
            type="submit"
            disabled={pending}
            aria-label={`Delete ${label}`}
            className={cn(actionClass, "text-danger")}
          >
            Delete
          </button>
        </form>
      </div>
      {error && !pending && <Alert>{error}</Alert>}
    </li>
  );
}
