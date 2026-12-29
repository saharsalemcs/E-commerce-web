import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export default function ProductNotFound() {
  return (
    <EmptyState
      title="This product is not available"
      description="It may have been removed, or the link is wrong."
      action={
        <Link href="/products" className={buttonClass()}>
          See all products
        </Link>
      }
    />
  );
}
