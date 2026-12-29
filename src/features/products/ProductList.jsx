import { cn } from "@/lib/cn";
import { ProductCard, ProductCardSkeleton } from "./ProductCard";

const layouts = {
  grid: "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5",
  // Beside the filter panel, so one column less.
  catalog: "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:grid-cols-4",
  // One row that scrolls sideways.
  shelf:
    "-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 *:w-48 *:shrink-0 *:snap-start sm:*:w-60",
};

export function ProductList({ products, layout = "grid" }) {
  return (
    <ul className={cn(layouts[layout])}>
      {products.map((product) => (
        <li key={product.slug}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

export function ProductListSkeleton({ count = 5, layout = "grid" }) {
  return (
    <div
      role="status"
      aria-label="Loading products"
      className={cn(layouts[layout])}
    >
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
