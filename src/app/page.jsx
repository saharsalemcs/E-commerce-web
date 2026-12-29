import { Suspense } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  getCategoryShowcase,
  getProducts,
} from "@/features/catalog/catalogApi";
import { CategoryMosaic } from "@/features/home/CategoryMosaic";
import { Hero } from "@/features/home/Hero";
import { HomeSection } from "@/features/home/HomeSection";
import {
  ProductList,
  ProductListSkeleton,
} from "@/features/products/ProductList";
import { formatPrice } from "@/lib/format";

const BUDGET_PIASTERS = 100_000;
const MAX_TILES = 8;

async function Showcase() {
  const categories = (await getCategoryShowcase()).slice(0, MAX_TILES);

  return (
    <>
      <Hero stalls={categories} />
      {categories.length > 0 && (
        <HomeSection id="categories" title="Walk the stalls">
          <CategoryMosaic categories={categories} />
        </HomeSection>
      )}
    </>
  );
}

async function BudgetShelf() {
  const { products } = await getProducts({
    maxPrice: BUDGET_PIASTERS,
    inStock: true,
    limit: 12,
  });
  if (products.length === 0) return null;

  return (
    <HomeSection
      id="budget"
      title={`Under ${formatPrice(BUDGET_PIASTERS)}`}
      href={`/products?maxPrice=${BUDGET_PIASTERS}`}
      linkText="See all"
    >
      <ProductList products={products} layout="shelf" />
    </HomeSection>
  );
}

async function NewArrivals() {
  const { products } = await getProducts({ sort: "newest", limit: 10 });

  return products.length > 0 ? (
    <ProductList products={products} />
  ) : (
    <EmptyState
      title="No products yet"
      description="New products will appear here."
    />
  );
}

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<Skeleton className="h-[36rem]" />}>
        <Showcase />
      </Suspense>
      <Suspense>
        <BudgetShelf />
      </Suspense>
      <HomeSection
        id="arrivals"
        title="Just arrived"
        href="/products"
        linkText="See all"
      >
        <Suspense fallback={<ProductListSkeleton count={10} />}>
          <NewArrivals />
        </Suspense>
      </HomeSection>
    </>
  );
}
