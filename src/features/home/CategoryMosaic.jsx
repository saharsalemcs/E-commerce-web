import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { categoryHref } from "@/features/catalog/catalogApi";
import { ProductImage } from "@/features/products/ProductImage";
import { cn } from "@/lib/cn";

// The first four tiles fill two rows; the rest are single tiles.
const spans = ["col-span-2 row-span-2", "", "", "col-span-2"];

export function CategoryMosaic({ categories }) {
  return (
    <ul className="grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] sm:gap-4 lg:grid-cols-4">
      {categories.map(({ slug, name, tone, total, product }, index) => (
        <li key={slug} className={spans[index]}>
          <Link
            href={categoryHref(slug)}
            style={{ backgroundColor: tone }}
            className="group relative block h-full overflow-hidden rounded-3xl p-4 sm:p-5"
          >
            <h3
              className={cn(
                "text-xl font-bold sm:text-2xl",
                index === 0 && "sm:text-4xl",
              )}
            >
              {name}
            </h3>
            <p className="text-sm">
              {total} {total === 1 ? "product" : "products"}
            </p>
            <ProductImage
              src={product.image}
              alt=""
              loading="lazy"
              className="absolute right-2 bottom-2 h-[68%] w-[72%] object-right-bottom transition duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:scale-106"
            />
            <span className="absolute bottom-4 left-4 grid size-9 place-items-center rounded-full bg-white transition group-hover:rotate-45">
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
