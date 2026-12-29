import Link from "next/link";
import { Price } from "@/components/ui/Price";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product }) {
  const { title, slug, image, priceMin, priceMax, inStock } = product;

  return (
    <article className="group relative">
      <div className="bg-surface relative overflow-hidden rounded-3xl p-5">
        <ProductImage
          src={image}
          alt=""
          loading="lazy"
          className={cn(
            "aspect-square w-full transition duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-108",
            !inStock && "opacity-40 grayscale",
          )}
        />
        {!inStock && (
          <span className="bg-ink absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-white">
            Sold out
          </span>
        )}
      </div>
      <h3 className="mt-3 line-clamp-2 font-sans leading-snug tracking-normal">
        {/* The overlay makes the whole card one link. */}
        <Link
          href={`/products/${slug}`}
          className="group-hover:underline after:absolute after:inset-0 after:rounded-3xl"
        >
          {title}
        </Link>
      </h3>
      <p className="mt-1">
        {priceMin !== priceMax && <span className="text-muted">From </span>}
        <Price piasters={priceMin} className="text-lg" />
      </p>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="aspect-square rounded-3xl" />
      <Skeleton className="h-4 rounded-full" />
      <Skeleton className="h-5 w-1/2 rounded-full" />
    </div>
  );
}
