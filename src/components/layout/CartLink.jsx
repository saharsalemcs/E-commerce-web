import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { countPieces, getCart } from "@/features/cart/cartApi";

export async function CartLink() {
  // The header must never take the whole page down with it.
  const count = countPieces(await getCart().catch(() => null));

  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
      className="hover:bg-surface relative grid size-12 place-items-center rounded-full transition"
    >
      <ShoppingBag aria-hidden="true" className="size-5" />
      {count > 0 && (
        <span
          // A new key restarts the animation when the count changes.
          key={count}
          className="animate-rise bg-accent absolute top-0.5 right-0 min-w-5 rounded-full px-1.5 text-center text-xs leading-5 font-bold tabular-nums"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
