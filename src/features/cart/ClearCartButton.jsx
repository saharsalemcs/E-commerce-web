"use client";

import { useActionState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { clearCart } from "./cartActions";

export function ClearCartButton() {
  const [state, formAction, pending] = useActionState(clearCart, null);

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm("Remove everything from your cart?")) {
          event.preventDefault();
        }
      }}
      className="space-y-3"
    >
      <Button type="submit" variant="outline" size="sm" loading={pending}>
        Empty the cart
      </Button>
      {state?.message && !pending && <Alert>{state.message}</Alert>}
    </form>
  );
}
